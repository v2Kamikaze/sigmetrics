import { describe, expect, it } from 'vitest'
import { defenses, strongAgainst } from './advantage.repository'

describe('vantagens de tipo', () => {
  it('lista os alvos que levam dano dobrado', () => {
    expect(strongAgainst('WATER')).toEqual(['FIRE', 'GROUND', 'ROCK'])
    expect(strongAgainst('NORMAL')).toEqual([])
  })
  it('combina os dois tipos na defesa', () => {
    const { weak, immune } = defenses(['ROCK', 'DARK'])
    expect(weak[0]).toEqual({ type: 'FIGHTING', factor: 4 })
    expect(immune.map((m) => m.type)).toEqual(['PSYCHIC'])
  })
})
