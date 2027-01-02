import table from '@data/evolucoes.json'
import pokedex from '@data/pokedex.json'
import tierList from '@data/sigma-tierlist.json'
import { MOVE_CATEGORIES, POKEMON_TYPES, ROLES, TIERS } from './pokemon.constants'
import type { NonEmpty, Species, Tier } from './pokemon.types'

// Validação do JSON externo: se a fonte dos dados mudar o formato, falha aqui com uma mensagem clara.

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
// para espécies fora da tier list do Sigma, a caixa é deduzida do multiplicador PvP da TierDex
const TIER_BY_PVP: Record<number, Tier> = {
  1: 'Tier 5',
  1.1: 'Tier 4',
  1.35: 'Tier 3',
  1.6: 'Tier 2',
  1.65: 'Tier 1',
  1.8: 'Ultra Rare',
}

const listedTiers = new Map(tierList.species.map((entry) => [entry.id, oneOf(TIERS, entry.normal, entry.name)]))

export const SPECIES: readonly Species[] = pokedex.map(
  ({ id, slug, name, role, types, base, scaling, shinyTier, moves }) => ({
    id,
    slug,
    name,
    base,
    types: nonEmpty(
      types.map((type) => oneOf(POKEMON_TYPES, type, name)),
      name,
    ),
    role: oneOf(ROLES, role, name),
    scaling,
    tiers: {
      normal: listedTiers.get(id) ?? TIER_BY_PVP[scaling.normal.pvp] ?? 'sem caixa',
      shiny: oneOf(TIERS, shinyTier, name),
    },
    moves: moves.map((move) => ({
      ...move,
      type: oneOf(POKEMON_TYPES, move.type, name),
      category: oneOf(MOVE_CATEGORIES, move.category, name),
    })),
  }),
)

export function getSpecies(slug: string): Species {
  const found = SPECIES.find((species) => species.slug === slug)
  if (!found) throw new Error(`Espécie desconhecida: ${slug}`)
  return found
}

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
