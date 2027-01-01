// Gera data/pokedex.json a partir da Sigma TierDex. Uso: npm run dex
// Os arquivos de lá são lidos como texto e interpretados como JSON: nenhum código deles é executado.
import { writeFile } from 'node:fs/promises'

const SOURCE = 'https://sigma-tierdex.stellartrout16.chatgpt.site'

async function assigned(file) {
  const response = await fetch(`${SOURCE}/${file}`)
  if (!response.ok) throw new Error(`${response.status} em ${file}`)
  const text = await response.text()
  return JSON.parse(
    text
      .slice(text.indexOf('=') + 1)
      .trim()
      .replace(/;$/, ''),
  )
}

const slugify = (name) =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/♀/g, '-f')
    .replace(/♂/g, '-m')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const [dex, extra] = await Promise.all([assigned('data.js'), assigned('calculator-data.js')])

const species = dex.map(({ id, name, role, types, pve, pvp, shiny }) => ({
  id,
  slug: slugify(name),
  name,
  role,
  types,
  base: extra[id].base,
  scaling: { normal: { pve, pvp }, shiny: { pve: shiny.pve, pvp: shiny.pvp } },
  shinyTier: shiny.tier,
  moves: extra[id].moves.map(({ name, type, category, power, learnLevel, cooldownMs }) => ({
    name,
    type,
    category,
    power,
    learnLevel,
    cooldownMs,
  })),
}))

for (const { name, scaling } of species)
  for (const value of [...Object.values(scaling.normal), ...Object.values(scaling.shiny)])
    if (!(value >= 1 && value <= 5)) throw new Error(`Multiplicador estranho em ${name}: ${value}`)

await writeFile('data/pokedex.json', `${JSON.stringify(species)}\n`)
console.log(species.length, 'espécies')
