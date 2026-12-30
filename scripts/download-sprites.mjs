// Baixa uma vez os sprites de todas as espécies para public/sprites. O app só usa os arquivos locais.
// Uso: npm run sprites (pula o que já existe)
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const POKEAPI = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'
const SIGMA = 'https://cdn.poke.sigmaproject.online/sprites/species'
const PARALLEL = 8

const data = JSON.parse(await readFile('data/sigma-calculadora.json', 'utf8'))
const ids = data.book.species.map((species) => species.id)

// fontes em ordem de preferência
function sources(style, id, shiny) {
  const folder = shiny ? 'shiny/' : ''
  const sigma = `${SIGMA}/${id}${shiny ? '-shiny' : ''}.png?v=1`
  const still = `${POKEAPI}/${folder}${id}.png`
  if (style === '3d') return [`${POKEAPI}/other/home/${folder}${id}.png`, still, sigma]
  return [`${POKEAPI}/versions/generation-v/black-white/animated/${folder}${id}.gif`, still, sigma]
}

async function fetchFirst(urls) {
  for (const url of urls) {
    const response = await fetch(url)
    if (response.ok) return { url, bytes: Buffer.from(await response.arrayBuffer()) }
    if (response.status !== 404) throw new Error(`${response.status} em ${url}`)
  }
  return null
}

async function save({ style, id, shiny }) {
  const file = `public/sprites/${style}/${shiny ? 'shiny' : 'normal'}/${id}.webp`
  if (
    await access(file).then(
      () => true,
      () => false,
    )
  )
    return 'já existia'
  const found = await fetchFirst(sources(style, id, shiny))
  if (!found) return `SEM IMAGEM ${style} ${id}${shiny ? ' shiny' : ''}`

  const image = sharp(found.bytes, { animated: true })
  if (style === '3d') image.resize(256, 256, { fit: 'inside', withoutEnlargement: true })
  await writeFile(file, await image.webp(style === '3d' ? { quality: 82 } : { lossless: true }).toBuffer())

  if (found.url.startsWith(SIGMA)) return 'fonte: wiki do Sigma'
  return style === '3d' && !found.url.includes('/other/home/') ? 'fonte: 3D ausente, usou pixel' : 'baixado'
}

const jobs = ['pixel', '3d'].flatMap((style) =>
  [false, true].flatMap((shiny) => ids.map((id) => ({ style, id, shiny }))),
)
for (const job of jobs)
  await mkdir(`public/sprites/${job.style}/${job.shiny ? 'shiny' : 'normal'}`, { recursive: true })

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
