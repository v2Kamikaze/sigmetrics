import { HP_FACTOR } from '@/engine/evaluation.helpers'
import type { Stat, Stats } from '@/engine/pokemon/pokemon.types'

/** A VIDA volta à escala dos outros atributos, senão as demais barras somem. */
export const barValue = (stats: Stats, stat: Stat) => (stat === 'hp' ? stats.hp / HP_FACTOR : stats[stat])
