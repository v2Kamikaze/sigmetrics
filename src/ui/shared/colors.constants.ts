import type { PokemonType, Rarity } from '@/engine/pokemon/pokemon.types'

export const TYPE_COLORS: Record<PokemonType, string> = {
  NORMAL: '#c9c3db',
  FIRE: '#ff9a5c',
  WATER: '#8ab0ff',
  GRASS: '#8edb6a',
  ELECTRIC: '#f5d547',
  ICE: '#b8d4f5',
  FIGHTING: '#ff8c7a',
  POISON: '#d58cf5',
  GROUND: '#e0b066',
  FLYING: '#c3c4ff',
  PSYCHIC: '#ff7fc4',
  BUG: '#b8db4a',
  ROCK: '#cdb487',
  GHOST: '#b6a4f5',
  DRAGON: '#a89eff',
  DARK: '#b8accb',
  STEEL: '#c2ccd8',
  FAIRY: '#ffaee2',
}
export const RARITY_COLORS: Record<Rarity['name'], string> = {
  Fraco: '#aeb6cc',
  Comum: '#e6ebf5',
  Incomum: '#6fdc8c',
  Raro: '#5fb4ff',
  Épico: '#c78bff',
  Lendário: '#ffc857',
  Ancestral: '#ff8c7a',
  Divino: '#9ff3ff',
}
export const SHINY_COLOR = '#ffc857'
