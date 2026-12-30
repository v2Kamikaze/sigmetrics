import { describe, expect, it } from 'vitest'
import { computeGenetics, computePower, computeStats } from './evaluation.helpers'
import { mapStats } from './pokemon/pokemon.helpers'
import type { Specimen, Stats } from './pokemon/pokemon.types'

const base = mapStats(() => 35)
const species = { base, shinyMult: 2 }
const specimen = (ivs: Stats, shiny = false): Specimen => ({ ivs, level: 100, rarity: 1, nature: 'hardy', shiny })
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
