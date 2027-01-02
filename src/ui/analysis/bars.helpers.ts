import * as Calc from '@/engine/calc'
import type { Stat, Stats } from '@/engine/pokemon/pokemon.types'

/** A VIDA volta à escala dos outros atributos, senão as demais barras somem. */
export const barValue = (stats: Stats, stat: Stat) => (stat === 'hp' ? stats.hp / Calc.HP_FACTOR : stats[stat])
