import advantages from '@data/vantagens.json'
import { POKEMON_TYPES } from './pokemon.constants'
import type { PokemonType } from './pokemon.types'

// o JSON tem listas vazias, que o TypeScript leria como never[]
const table: Readonly<Record<string, readonly string[]>> = advantages

/** Tipos contra os quais um golpe deste tipo bate dobrado. */
export const strongAgainst = (type: PokemonType): readonly PokemonType[] =>
  POKEMON_TYPES.filter((target) => table[type]?.includes(target))
