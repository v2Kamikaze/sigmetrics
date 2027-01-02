import { LIMITS } from '../pokemon/pokemon.constants'
import { mapStats, NATURE_NAMES, sumStats } from '../pokemon/pokemon.helpers'
import type { Specimen, Stat, Stats } from '../pokemon/pokemon.types'
import { GENETICS_AVERAGE_IV, GENETICS_LEVEL, GENETICS_MAX_RARITY } from './constants'
import { natureMult, rawStat } from './stats'

function geneticValue(base: Stats, { ivs, rarity, nature }: Pick<Specimen, 'ivs' | 'rarity' | 'nature'>) {
  const average = (stat: Stat) => rawStat(base[stat], GENETICS_AVERAGE_IV, GENETICS_LEVEL, stat)
  const natureFactor = sumStats((stat) => average(stat) * natureMult(nature, stat)) / sumStats(average)
  return sumStats((stat) => rawStat(base[stat], ivs[stat], GENETICS_LEVEL, stat)) * rarity * rarity * natureFactor
}

const PERFECT_IVS = mapStats(() => LIMITS.iv.max)

/**
 * Percentual de genética: quanto o exemplar chega do teto da própria espécie.
 *
 * valor = soma dos atributos no nível 100, antes dos multiplicadores
 *         × raridade² × fator da natureza (média ponderada dos atributos com IV 15,5)
 * teto  = o mesmo valor com IVs 31, Lendário e a melhor natureza
 * resultado = corta_decimais(valor ÷ teto × 100), entre 0 e 100
 */
export function computeGenetics(base: Stats, specimen: Specimen): number {
  const ceiling = Math.max(
    ...NATURE_NAMES.map((nature) => geneticValue(base, { ivs: PERFECT_IVS, rarity: GENETICS_MAX_RARITY, nature })),
  )
  return Math.max(0, Math.min(100, Math.floor((geneticValue(base, specimen) / ceiling) * 100)))
}
