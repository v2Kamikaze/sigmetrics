import { describe, expect, it } from 'vitest'
import { SPECIES } from '@/engine/pokemon/pokemon.repository'
import { filterSpecies, groupByTier, NO_FILTERS } from './tierlist.helpers'

const names = (filters: Partial<typeof NO_FILTERS>) =>
  filterSpecies(SPECIES, { ...NO_FILTERS, ...filters }).map(({ name }) => name)

describe('tier list', () => {
  it('busca por nome ou número', () => {
    expect(names({ query: '#025' })).toEqual(['Pikachu'])
    expect(names({ query: 'gible' })).toEqual(['Gible'])
  })
  it('combina região, tipo e função', () => {
    expect(names({ region: 'sinnoh', type: 'DRAGON', role: 'attacker' })).toContain('Garchomp')
    expect(names({ region: 'kanto' })).toHaveLength(151)
  })
  it('agrupa por tier, da melhor para a pior, sem perder espécies', () => {
    const groups = groupByTier(SPECIES, 'normal')
    const tiers = groups.map(({ tier }) => tier)
    expect(tiers).toEqual([
      'Ultra Rare',
      'Super Rare',
      'Tier 1',
      'Tier 2',
      'Tier 3',
      'Tier 4',
      'Tier 5',
      'Tier 6',
      'Tier 7',
    ])
    expect(groups.flatMap(({ species }) => species)).toHaveLength(SPECIES.length)
  })
})
