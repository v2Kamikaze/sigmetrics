import type { LIMITS, NATURES, POKEMON_TYPES, RARITIES, ROLES, STATS, TIERS } from './pokemon.constants'

export type Stat = (typeof STATS)[number]
export type Stats = Readonly<Record<Stat, number>>
export type PokemonType = (typeof POKEMON_TYPES)[number]
export type Role = (typeof ROLES)[number]
export type Tier = (typeof TIERS)[number]
export type Rarity = (typeof RARITIES)[number]
export type RarityMult = Rarity['mult']
export type Nature = keyof typeof NATURES
export type NatureStat = Exclude<Stat, 'hp'>
export type Limit = (typeof LIMITS)[keyof typeof LIMITS]

/** Natureza neutra: sobe e desce o mesmo atributo. */
export interface NatureEffect {
  readonly up: NatureStat
  readonly down: NatureStat
}

export type NonEmpty<T> = readonly [T, ...T[]]

export interface Species {
  readonly id: number
  readonly slug: string
  readonly name: string
  readonly variant: boolean
  readonly base: Stats
  readonly types: NonEmpty<PokemonType>
  readonly role: Role
  /** multiplicador do shiny, aplicado a todos os atributos menos velocidade */
  readonly shinyMult: number
}

/** Dados de um exemplar capturado. */
export interface Specimen {
  readonly ivs: Stats
  readonly level: number
  readonly rarity: RarityMult
  readonly nature: Nature
  readonly shiny: boolean
}
