import type { NatureEffect, NatureStat, PokemonType, Role, Stat } from './pokemon.types'

export const STATS = ['hp', 'atk', 'def', 'spAtk', 'spDef', 'speed'] as const

export const POKEMON_TYPES = [
  'NORMAL',
  'FIRE',
  'WATER',
  'GRASS',
  'ELECTRIC',
  'ICE',
  'FIGHTING',
  'POISON',
  'GROUND',
  'FLYING',
  'PSYCHIC',
  'BUG',
  'ROCK',
  'GHOST',
  'DRAGON',
  'DARK',
  'STEEL',
  'FAIRY',
] as const

/** PvE: rotas, dungeons, bosses e Pilar Celeste. PvP: arena, torneios, guerras e quadras. */
export const MODES = [
  { id: 'pve', name: 'PvE' },
  { id: 'pvp', name: 'PvP' },
] as const

export const TYPE_LABELS: Record<PokemonType, string> = {
  NORMAL: 'Normal',
  FIRE: 'Fogo',
  WATER: 'Água',
  GRASS: 'Planta',
  ELECTRIC: 'Elétrico',
  ICE: 'Gelo',
  FIGHTING: 'Lutador',
  POISON: 'Venenoso',
  GROUND: 'Terra',
  FLYING: 'Voador',
  PSYCHIC: 'Psíquico',
  BUG: 'Inseto',
  ROCK: 'Pedra',
  GHOST: 'Fantasma',
  DRAGON: 'Dragão',
  DARK: 'Sombrio',
  STEEL: 'Aço',
  FAIRY: 'Fada',
}

export const MOVE_CATEGORIES = ['PHYSICAL', 'SPECIAL'] as const

export const ROLES = ['attacker', 'tank', 'support'] as const

export const TIERS = [
  'Celestial',
  'Mythic',
  'Legendary',
  'Ultra Rare',
  'Super Rare',
  'Tier 1',
  'Tier 2',
  'Tier 3',
  'Tier 4',
  'Tier 5',
  'Tier 6',
  'Tier 7',
  'Unranked',
  'sem caixa',
] as const

export const RARITIES = [
  { name: 'Fraco', mult: 0.9 },
  { name: 'Comum', mult: 1 },
  { name: 'Incomum', mult: 1.2 },
  { name: 'Raro', mult: 1.4 },
  { name: 'Épico', mult: 1.6 },
  { name: 'Lendário', mult: 1.8 },
  { name: 'Ancestral', mult: 2 },
  { name: 'Divino', mult: 2.2 },
] as const

export const LIMITS = { iv: { min: 0, max: 31 }, level: { min: 1, max: 2000 } } as const

const effect = (up: NatureStat, down: NatureStat): NatureEffect => ({ up, down })

export const NATURES = {
  adamant: effect('atk', 'spAtk'),
  bashful: effect('spAtk', 'spAtk'),
  bold: effect('def', 'atk'),
  brave: effect('atk', 'speed'),
  calm: effect('spDef', 'atk'),
  careful: effect('spDef', 'spAtk'),
  docile: effect('def', 'def'),
  gentle: effect('spDef', 'def'),
  hardy: effect('atk', 'atk'),
  hasty: effect('speed', 'def'),
  impish: effect('def', 'spAtk'),
  jolly: effect('speed', 'spAtk'),
  lax: effect('def', 'spDef'),
  lonely: effect('atk', 'def'),
  mild: effect('spAtk', 'def'),
  modest: effect('spAtk', 'atk'),
  naive: effect('speed', 'spDef'),
  naughty: effect('atk', 'spDef'),
  quiet: effect('spAtk', 'speed'),
  quirky: effect('spDef', 'spDef'),
  rash: effect('spAtk', 'spDef'),
  relaxed: effect('def', 'speed'),
  sassy: effect('spDef', 'speed'),
  serious: effect('speed', 'speed'),
  timid: effect('speed', 'atk'),
} as const satisfies Record<string, NatureEffect>

export const STAT_LABELS: Record<Stat, string> = {
  hp: 'VIDA',
  atk: 'ATQ',
  def: 'DEF',
  spAtk: 'ATQ.ESP',
  spDef: 'DEF.ESP',
  speed: 'VEL',
}
export const ROLE_LABELS: Record<Role, string> = { attacker: 'Atacante', tank: 'Defensor', support: 'Suporte' }
