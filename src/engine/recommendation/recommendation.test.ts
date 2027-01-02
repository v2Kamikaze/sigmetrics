import { describe, expect, it } from 'vitest'
import { evaluate } from '@/engine/evaluation.helpers'
import { mapStats } from '@/engine/pokemon/pokemon.helpers'
import { getDescendants, getLine, getSpecies } from '@/engine/pokemon/pokemon.repository'
import type { Specimen, Stats } from '@/engine/pokemon/pokemon.types'
import { recommend } from './recommendation'
import { minScore } from './tier.helpers'

const zero = mapStats(() => 0)
const mid = mapStats(() => 15)
const max = mapStats(() => 31)

function run(slug: string, ivs: Stats) {
  const specimen: Specimen = { ivs, level: 50, rarity: 1, nature: 'hardy', shiny: false, mode: 'pve' }
  const [first, ...rest] = getLine(getSpecies(slug))
  return recommend([evaluate(first, specimen), ...rest.map((s) => evaluate(s, specimen))], specimen)
}

describe('recomendação', () => {
  it('Tyrogue tem três evoluções', () => {
    const names = getDescendants(getSpecies('tyrogue').id).map((s) => s.name)
    expect(names.sort()).toEqual(['Hitmonchan', 'Hitmonlee', 'Hitmontop'])
  })
  it('IVs ruins pedem outro exemplar', () => {
    expect(run('scyther', zero).kind).toBe('skip')
  })
  it('só formas finais disputam o melhor caminho', () => {
    expect(run('dratini', max).best.species.name).toBe('Dragonite')
  })
  it.each([
    [{ ...max, def: 0 }, 'Hitmonlee'],
    [max, 'Hitmontop'],
    [{ ...max, atk: 0, speed: 0 }, 'Hitmonchan'],
  ])('Tyrogue segue ATQ x DEF (%#)', (ivs, expected) => {
    expect(run('tyrogue', ivs).best.species.name).toBe(expected)
  })
  it('Scyther x Scizor medianos: tanto faz', () => {
    const recommendation = run('scyther', mid)
    expect(recommendation.kind).toBe('either')
    expect(recommendation.reasons[0]).toContain('VEL (Scyther)')
  })
  it('entre evoluções, a melhor tier vence', () => {
    expect(run('slowpoke', max).best.species.name).toBe('Slowking')
    expect(run('eevee', max).winners.map((w) => w.tier)).toEqual(expect.arrayContaining(['Tier 2']))
    expect(run('eevee', max).winners.every((w) => w.tier === 'Tier 2')).toBe(true)
  })
  it('caixa alta tolera IVs piores', () => {
    expect([minScore('Tier 2'), minScore('Tier 4'), minScore('Tier 6')]).toEqual([35, 45, 55])
  })
  it('quem não evolui aparece só com o nome', () => {
    expect(run('tyranitar', max).title).toBe('Tyranitar')
  })
})
