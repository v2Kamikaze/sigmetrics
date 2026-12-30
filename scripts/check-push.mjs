// Regras sobre o que está sendo enviado. Recebe pela entrada padrão as linhas do hook pre-push.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const lines = (text) => text.split('\n').filter(Boolean)
const ZERO = /^0+$/
const CONVENTIONAL = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([\w./-]+\))?!?: \S/
const APP_FILES = /^(src\/|public\/|data\/|index\.html)/
const errors = []

function check(localSha, remoteSha) {
  const base = ZERO.test(remoteSha) ? lines(git('rev-list', '--max-count=1', '--remotes', localSha))[0] : remoteSha
  const commits = lines(git('rev-list', base ? `${base}..${localSha}` : localSha))

  for (const sha of commits) {
    const [subject, ...body] = git('log', '-1', '--format=%B', sha).split('\n')
    if (!CONVENTIONAL.test(subject)) errors.push(`commit fora do padrão semântico: "${subject}"`)
    if (/co-authored-by:.*claude/i.test(body.join('\n'))) errors.push(`commit com coautoria do Claude: "${subject}"`)
  }

  if (!base) return
  const changed = lines(git('diff', '--name-only', base, localSha))
  if (!changed.some((file) => APP_FILES.test(file))) return

  const versionAt = (sha) => JSON.parse(git('show', `${sha}:package.json`)).version
  const version = versionAt(localSha)
  if (version === versionAt(base)) errors.push(`o app mudou e a versão continua ${version}`)
  if (!git('show', `${localSha}:CHANGELOG.md`).includes(`## ${version} `))
    errors.push(`CHANGELOG.md sem a versão ${version}`)
}

for (const line of lines(readFileSync(0, 'utf8'))) {
  const [localRef, localSha, , remoteSha] = line.split(' ')
  if (localRef.startsWith('refs/heads/') && !ZERO.test(localSha)) check(localSha, remoteSha)
}

if (errors.length > 0) {
  console.error(`pre-push bloqueado:\n${errors.map((error) => `  - ${error}`).join('\n')}`)
  process.exit(1)
}
