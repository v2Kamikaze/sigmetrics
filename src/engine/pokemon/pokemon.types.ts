import type {
  LIMITS,
  MODES,
  MOVE_CATEGORIES,
  NATURES,
  POKEMON_TYPES,
  RARITIES,
  ROLES,
  STATS,
  TIERS,
} from './pokemon.constants'

export type Stat = (typeof STATS)[number]
export type Stats = Readonly<Record<Stat, number>>
export type PokemonType = (typeof POKEMON_TYPES)[number]
export type Role = (typeof ROLES)[number]
export type Tier = (typeof TIERS)[number]
export type Variant = 'normal' | 'shiny'
export type MoveCategory = (typeof MOVE_CATEGORIES)[number]

export interface Move {
  readonly name: string
  readonly type: PokemonType
  readonly category: MoveCategory
  /** 0 em golpes de status */
  readonly power: number
  readonly learnLevel: number
  readonly cooldownMs: number
}

export type Mode = (typeof MODES)[number]['id']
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
  readonly base: Stats
  readonly types: NonEmpty<PokemonType>
  readonly role: Role
  /** multiplicadores aplicados a todos os atributos menos velocidade */
  readonly scaling: Readonly<Record<Variant, Readonly<Record<Mode, number>>>>
  readonly tiers: Readonly<Record<Variant, Tier>>
  readonly moves: readonly Move[]
}

/** Dados de um exemplar capturado. */
export interface Specimen {
  readonly ivs: Stats
  readonly level: number
  readonly rarity: RarityMult
  readonly nature: Nature
  readonly shiny: boolean
  readonly mode: Mode
}
