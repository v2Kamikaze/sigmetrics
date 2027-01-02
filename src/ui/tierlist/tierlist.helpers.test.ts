import { describe, expect, it } from 'vitest'
import { SPECIES } from '@/engine/pokemon/pokemon.repository'
import { filterSpecies, groupByMultiplier, NO_FILTERS } from './tierlist.helpers'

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
  it('agrupa do maior multiplicador para o menor, sem perder espécies', () => {
    const groups = groupByMultiplier(SPECIES, 'normal', 'pvp')
    expect(groups.map(({ multiplier }) => multiplier)).toEqual([1.8, 1.65, 1.6, 1.35, 1.1, 1])
    expect(groups.flatMap(({ species }) => species)).toHaveLength(SPECIES.length)
  })
})
