import chart from '@data/tipos.json'
import { POKEMON_TYPES } from '../pokemon/pokemon.constants'
import type { PokemonType } from '../pokemon/pokemon.types'

// só os fatores diferentes de 1: atacante -> defensor
const table: Readonly<Record<string, Readonly<Record<string, number>>>> = chart

const factor = (attack: PokemonType, defender: PokemonType) => table[attack]?.[defender] ?? 1

/** Tipos contra os quais um golpe deste tipo bate dobrado. */
export const strongAgainst = (type: PokemonType): readonly PokemonType[] =>
  POKEMON_TYPES.filter((target) => factor(type, target) > 1)

export interface Matchup {
  readonly type: PokemonType
  /** quanto o Pokémon recebe de um golpe deste tipo */
  readonly factor: number
}

/** Fraquezas, resistências e imunidades, já combinando os tipos do defensor. */
export function defenses(types: readonly PokemonType[]) {
  const all: Matchup[] = POKEMON_TYPES.map((type) => ({
    type,
    factor: types.reduce((total, defender) => total * factor(type, defender), 1),
  }))
  return {
    weak: all.filter((m) => m.factor > 1).sort((a, b) => b.factor - a.factor),
    resists: all.filter((m) => m.factor > 0 && m.factor < 1).sort((a, b) => a.factor - b.factor),
    immune: all.filter((m) => m.factor === 0),
  }
}
