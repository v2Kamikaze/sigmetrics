import { describe, expect, it } from 'vitest'
import { getSpecies } from '@/engine/pokemon/pokemon.repository'
import { INITIAL_SPECIMEN } from './specimen.helpers'
import { fromSearch, toSearch } from './specimen-url.helpers'

describe('exemplar na URL', () => {
  it('volta igual depois de ir e voltar', () => {
    const selection = { status: 'selected', species: getSpecies('eevee') } as const
    const specimen = {
      level: 35,
      rarity: 1.4,
      nature: 'adamant',
      shiny: true,
      mode: 'pvp',
      ivs: { hp: 0, atk: 31, def: 2, spAtk: 3, spDef: 4, speed: 5 },
    } as const
    expect(fromSearch(toSearch(selection, specimen))).toEqual({ selection, specimen })
  })

  it('ignora o que for inválido', () => {
    expect(fromSearch('?p=nada&nv=abc&r=7&nat=x&iv=99..')).toEqual({
      selection: { status: 'empty' },
      specimen: { ...INITIAL_SPECIMEN, ivs: { ...INITIAL_SPECIMEN.ivs, hp: 31 } },
    })
  })

  it('não suja a URL sem espécie escolhida', () => {
    expect(toSearch({ status: 'empty' }, INITIAL_SPECIMEN)).toBe('')
  })
})
