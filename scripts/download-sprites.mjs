// Baixa uma vez os sprites de todas as espécies para public/sprites. O app só usa os arquivos locais.
// Uso: npm run sprites (pula o que já existe)
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const POKEAPI = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
const PARALLEL = 8

const data = JSON.parse(await readFile('data/pokedex.json', 'utf8'))
const ids = data.map((species) => species.id)

// fontes em ordem de preferência
function sources(id, shiny) {
  const folder = shiny ? 'shiny/' : ''
  return [`${POKEAPI}/versions/generation-v/black-white/animated/${folder}${id}.gif`, `${POKEAPI}/${folder}${id}.png`]
}

async function fetchFirst(urls) {
  for (const url of urls) {
    const response = await fetch(url)
    if (response.ok) return { url, bytes: Buffer.from(await response.arrayBuffer()) }
    if (response.status !== 404) throw new Error(`${response.status} em ${url}`)
  }
  return null
}

async function save({ id, shiny }) {
  const file = `public/sprites/pixel/${shiny ? 'shiny' : 'normal'}/${id}.webp`
  if (
    await access(file).then(
      () => true,
      () => false,
    )
  )
    return 'já existia'
  const found = await fetchFirst(sources(id, shiny))
  if (!found) return `SEM IMAGEM ${id}${shiny ? ' shiny' : ''}`

  const image = sharp(found.bytes, { animated: true })
  await writeFile(file, await image.webp({ lossless: true }).toBuffer())
  return 'baixado'
}

const jobs = [false, true].flatMap((shiny) => ids.map((id) => ({ id, shiny })))
for (const folder of ['normal', 'shiny']) await mkdir(`public/sprites/pixel/${folder}`, { recursive: true })

const summary = {}
let next = 0
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (next < jobs.length) {
      const result = await save(jobs[next++])
      summary[result] = (summary[result] ?? 0) + 1
    }
  }),
)
console.log(jobs.length, 'arquivos:', summary)
