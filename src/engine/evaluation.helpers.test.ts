import { describe, expect, it } from 'vitest'
import { computeGenetics, computePower, computeStats, evaluate } from './evaluation.helpers'
import { mapStats } from './pokemon/pokemon.helpers'
import { getSpecies } from './pokemon/pokemon.repository'
import type { Specimen, Stats } from './pokemon/pokemon.types'

const base = mapStats(() => 35)
const one = { pve: 1, pvp: 1 }
const species = { base, scaling: { normal: one, shiny: { pve: 2, pvp: 2 } } }
const specimen = (ivs: Stats, shiny = false): Specimen => ({
  ivs,
  level: 100,
  rarity: 1,
  nature: 'hardy',
  shiny,
  mode: 'pve',
})
const zero = mapStats(() => 0)

describe('fórmulas', () => {
  it('calcula atributos e POWER (conta feita à mão)', () => {
    const stats = computeStats(species, specimen(zero))
    expect(stats).toEqual({ hp: 44, atk: 49, def: 49, spAtk: 49, spDef: 49, speed: 49 })
    expect(computePower(stats, 1)).toBe(289)
  })
  it('shiny não altera velocidade', () => {
    const stats = computeStats(species, specimen(zero, true))
    expect([stats.hp, stats.speed]).toEqual([88, 49])
  })
  it('exemplar perfeito tem 100% de genética', () => {
    expect(computeGenetics(base, { ...specimen(mapStats(() => 31)), rarity: 1.8 })).toBe(100)
  })
})

describe('fichas vistas no jogo', () => {
  const ficha = (slug: string, dados: Omit<Specimen, 'nature' | 'shiny' | 'mode'>, mode: Specimen['mode'] = 'pve') =>
    evaluate(getSpecies(slug), { ...dados, nature: 'quirky', shiny: false, mode })

  it('Tyranitar lendário, nível 319', () => {
    const ivs = { hp: 30, atk: 29, def: 7, spAtk: 27, spDef: 14, speed: 27 }
    expect(ficha('tyranitar', { ivs, level: 320, rarity: 1.8 }).power).toBe(8784)
    expect(ficha('tyranitar', { ivs, level: 319, rarity: 1.8 }).stats).toEqual({
      hp: 19968,
      atk: 1082,
      def: 830,
      spAtk: 794,
      spDef: 783,
      speed: 547,
    })
  })

  it('Tyrogue épico, nível 1', () => {
    const ivs = { hp: 23, atk: 14, def: 21, spAtk: 28, spDef: 13, speed: 26 }
    const tyrogue = ficha('tyrogue', { ivs, level: 1, rarity: 1.6 })
    expect(tyrogue.power).toBe(66)
    expect(tyrogue.stats).toEqual({
      hp: 24,
      atk: 8,
      def: 8,
      spAtk: 8,
      spDef: 8,
      speed: 8,
    })
  })

  it('PvP multiplica os atributos do Tyranitar por 1,6, menos a velocidade', () => {
    const ivs = { hp: 30, atk: 29, def: 7, spAtk: 27, spDef: 14, speed: 27 }
    const { stats: result } = ficha('tyranitar', { ivs, level: 320, rarity: 1.8 }, 'pvp')
    expect([result.atk, result.speed]).toEqual([1736, 549])
  })
})
