import { describe, expect, it } from 'vitest'
import { evaluate } from '@/engine/evaluation.helpers'
import { mapStats } from '@/engine/pokemon/pokemon.helpers'
import { getSpecies } from '@/engine/pokemon/pokemon.repository'
import type { RarityMult } from '@/engine/pokemon/pokemon.types'
import { rateQuality } from './quality.helpers'

function rate(slug: string, iv: number, rarity: RarityMult) {
  const specimen = { ivs: mapStats(() => iv), level: 50, rarity, nature: 'hardy', shiny: false, mode: 'pve' } as const
  return rateQuality(evaluate(getSpecies(slug), specimen), specimen).label
}

describe('o Pokémon é bom?', () => {
  it.each([
    ['tyranitar', 31, 1.8, 'Ótimo'],
    ['tyranitar', 31, 1, 'Bom'],
    ['eevee', 31, 1, 'Mediano'],
    ['tyranitar', 0, 1.8, 'Ruim'],
  ] as const)('%s com IVs %i e raridade %f: %s', (slug, iv, rarity, expected) => {
    expect(rate(slug, iv, rarity)).toBe(expected)
  })
})
