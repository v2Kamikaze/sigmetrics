import table from '@data/evolucoes.json'
import calculator from '@data/sigma-calculadora.json'
import tierList from '@data/sigma-tierlist.json'
import { POKEMON_TYPES, ROLES, TIERS } from './pokemon.constants'
import type { NonEmpty, Species, Tier } from './pokemon.types'

// Validação do JSON externo: se a wiki mudar o formato, falha aqui com uma mensagem clara.

function oneOf<T extends string>(allowed: readonly T[], value: string, context: string): T {
  const found = allowed.find((item) => item === value)
  if (found === undefined) throw new Error(`Dado inesperado em ${context}: "${value}"`)
  return found
}

function nonEmpty<T>([first, ...rest]: readonly T[], context: string): NonEmpty<T> {
  if (first === undefined) throw new Error(`Lista vazia em ${context}`)
  return [first, ...rest]
}

// normal e shiny têm os mesmos atributos, tipos e função; só muda o multiplicador
// as "variantes" dos dados repetem o nome de uma espécie e não têm evoluções cadastradas: ficam de fora
const listed = calculator.book.species.filter(({ variant }) => !variant)

export const SPECIES: readonly Species[] = listed.map(({ id, slug, name, normal }) => ({
  id,
  slug,
  name,
  base: normal.base,
  types: nonEmpty(
    normal.types.map((type) => oneOf(POKEMON_TYPES, type, name)),
    name,
  ),
  role: oneOf(ROLES, normal.role, name),
  shinyMult: normal.shinyMult,
}))

export function getSpecies(slug: string): Species {
  const found = SPECIES.find((species) => species.slug === slug)
  if (!found) throw new Error(`Espécie desconhecida: ${slug}`)
  return found
}

const byId = new Map(
  tierList.species.map((entry) => [
    entry.id,
    { normal: oneOf(TIERS, entry.normal, entry.name), shiny: oneOf(TIERS, entry.shiny, entry.name) },
  ]),
)

export const getTier = (id: number, shiny: boolean): Tier => byId.get(id)?.[shiny ? 'shiny' : 'normal'] ?? 'sem caixa'

/** Todas as formas alcançáveis a partir da espécie (referência externa). */
export function getDescendants(id: number): Species[] {
  return table.evolutions
    .filter((evolution) => evolution.from === id)
    .flatMap((evolution) => {
      const target = SPECIES.find((species) => species.id === evolution.to)
      return target ? [target, ...getDescendants(target.id)] : []
    })
}

/** A própria espécie seguida das evoluções. */
export const getLine = (species: Species): NonEmpty<Species> => [species, ...getDescendants(species.id)]

export const evolvesWithin = (id: number, ids: ReadonlySet<number>): boolean =>
  table.evolutions.some((evolution) => evolution.from === id && ids.has(evolution.to))

interface Condition {
  readonly trigger: string
  readonly relative_physical_stats?: string
  readonly minimum_level?: string
}

/** Evoluções que dependem de Ataque x Defesa: 1 = ATQ maior, -1 = ATQ menor, 0 = iguais. */
export const getStatRequirements = (from: number, to: number) =>
  table.evolutions
    .filter((evolution) => evolution.from === from && evolution.to === to)
    .flatMap((evolution): readonly Condition[] => evolution.traditionalConditions)
    .flatMap(({ relative_physical_stats: relation, minimum_level: minLevel = '1' }) =>
      relation ? [{ relation: Number(relation), minLevel: Number(minLevel) }] : [],
    )
