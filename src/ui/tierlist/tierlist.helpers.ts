import { TIERS } from '@/engine/pokemon/pokemon.constants'
import type { PokemonType, Role, Species, Tier, Variant } from '@/engine/pokemon/pokemon.types'
import { matchesQuery } from '@/ui/specimen/species-search.helpers'

export const REGIONS = [
  { id: 'kanto', name: 'Kanto', last: 151 },
  { id: 'johto', name: 'Johto', last: 251 },
  { id: 'hoenn', name: 'Hoenn', last: 386 },
  { id: 'sinnoh', name: 'Sinnoh', last: 493 },
] as const

export type Region = (typeof REGIONS)[number]['id']

export interface Filters {
  readonly query: string
  readonly region: Region | 'all'
  readonly type: PokemonType | 'all'
  readonly role: Role | 'all'
}

export const NO_FILTERS: Filters = { query: '', region: 'all', type: 'all', role: 'all' }

const regionOf = (id: number): Region => REGIONS.find(({ last }) => id <= last)?.id ?? 'sinnoh'

export const filterSpecies = (species: readonly Species[], { query, region, type, role }: Filters) =>
  species.filter(
    (item) =>
      (!query || matchesQuery(item, query)) &&
      (region === 'all' || regionOf(item.id) === region) &&
      (type === 'all' || item.types.includes(type)) &&
      (role === 'all' || item.role === role),
  )

export interface Group {
  readonly tier: Tier
  readonly species: readonly Species[]
}

/** Uma caixa por tier, da melhor para a pior; as vazias ficam de fora. */
export const groupByTier = (species: readonly Species[], variant: Variant): Group[] =>
  TIERS.map((tier) => ({ tier, species: species.filter((item) => item.tiers[variant] === tier) })).filter(
    (group) => group.species.length > 0,
  )
