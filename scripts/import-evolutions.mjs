// Completa data/evolucoes.json com as evoluções da PokeAPI que faltam. Uso: npm run evolutions
import { readFile, writeFile } from 'node:fs/promises'

const CSV = 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv'

async function rows(file) {
  const response = await fetch(`${CSV}/${file}.csv`)
  if (!response.ok) throw new Error(`${response.status} em ${file}`)
  const [header, ...lines] = (await response.text()).trim().split('\n')
  const keys = header.split(',')
  return lines.map((line) => Object.fromEntries(line.split(',').map((value, i) => [keys[i], value.trim()])))
}

const table = JSON.parse(await readFile('data/evolucoes.json', 'utf8'))
const dex = new Map(JSON.parse(await readFile('data/pokedex.json', 'utf8')).map((species) => [species.id, species]))
const [all, conditions, triggers] = await Promise.all(
  ['pokemon_species', 'pokemon_evolution', 'evolution_triggers'].map(rows),
)
const triggerName = new Map(triggers.map(({ id, identifier }) => [id, identifier]))
const known = new Set(table.evolutions.map(({ from, to }) => `${from}>${to}`))

let added = 0
for (const { id, evolves_from_species_id: parent } of all) {
  const from = dex.get(Number(parent))
  const to = dex.get(Number(id))
  if (!from || !to || known.has(`${from.id}>${to.id}`)) continue
  table.evolutions.push({
    from: from.id,
    fromName: from.name,
    to: to.id,
    toName: to.name,
    targetTypes: to.types,
    traditionalConditions: conditions
      .filter((condition) => condition.evolved_species_id === id)
      .map(({ evolution_trigger_id, minimum_level, relative_physical_stats }) => ({
        trigger: triggerName.get(evolution_trigger_id),
        ...(minimum_level && { minimum_level }),
        ...(relative_physical_stats && { relative_physical_stats }),
      })),
  })
  added++
}

table.evolutions.sort((a, b) => a.from - b.from || a.to - b.to)
await writeFile('data/evolucoes.json', `${JSON.stringify(table, null, 2)}\n`)
console.log(added, 'evoluções novas,', table.evolutions.length, 'no total')
