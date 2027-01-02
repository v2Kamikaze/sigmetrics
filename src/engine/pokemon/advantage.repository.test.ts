import { describe, expect, it } from 'vitest'
import { strongAgainst } from './advantage.repository'

describe('vantagens de tipo', () => {
  it('lista os alvos que levam dano dobrado', () => {
    expect(strongAgainst('WATER')).toEqual(['FIRE', 'GROUND', 'ROCK'])
    expect(strongAgainst('NORMAL')).toEqual([])
  })
})
