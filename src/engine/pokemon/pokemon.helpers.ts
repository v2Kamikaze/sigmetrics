import { NATURE_BOOST, NATURE_PENALTY } from '../formula.constants'
import { NATURES, STATS } from './pokemon.constants'
import type { Nature, Stat, Stats } from './pokemon.types'

export const isNature = (value: string): value is Nature => Object.hasOwn(NATURES, value)
export const NATURE_NAMES: readonly Nature[] = Object.keys(NATURES).filter(isNature)

export const isNeutral = (nature: Nature): boolean => NATURES[nature].up === NATURES[nature].down

export function natureMult(nature: Nature, stat: Stat): number {
  if (isNeutral(nature)) return 1
  const { up, down } = NATURES[nature]
  if (up === stat) return NATURE_BOOST
  return down === stat ? NATURE_PENALTY : 1
}

export const mapStats = (value: (stat: Stat) => number): Stats => ({
  hp: value('hp'),
  atk: value('atk'),
  def: value('def'),
  spAtk: value('spAtk'),
  spDef: value('spDef'),
  speed: value('speed'),
})

export const sumStats = (value: (stat: Stat) => number): number => STATS.reduce((total, stat) => total + value(stat), 0)
