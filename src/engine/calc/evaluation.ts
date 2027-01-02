import type { Species, Specimen, Stat, Stats, Tier } from '../pokemon/pokemon.types'
import { GENETICS_MAX_RARITY, HIGH_IV, HP_FACTOR, LOW_IV } from './constants'
import { ivFit, mainStats, type NatureFit, natureDelta, natureFit, score, weights } from './fit'
import { computeGenetics } from './genetics'
import { computePower, computeStats } from './stats'

/**
 * Resultado da avaliação de um exemplar numa espécie.
 * Nos exemplos: Tyranitar Lendário, nível 319, quirky, IVs 30/29/7/27/14/27
 * (VIDA, ATQ, DEF, ATQ.ESP, DEF.ESP, VEL).
 * O que está marcado como ESTIMADO é do Sigmetrics, não é regra do jogo.
 */
export interface Evaluation {
  readonly species: Species
  /** como aparecem na ficha, com a VIDA × HP_FACTOR. Ex.: 19968, 1082, 830, 794, 783, 547 */
  readonly stats: Stats
  /** computePower. Ex.: 8762 */
  readonly power: number
  /** computeGenetics, de 0 a 100. Ex.: 95 */
  readonly genetics: number | 'sem cálculo'
  /** ESTIMADO: ivFit, de 0 a 100. Ex.: 70 */
  readonly ivFit: number
  /** natureFit. Ex.: quirky é 'neutra' */
  readonly natureFit: NatureFit
  /** ESTIMADO: score, a nota da recomendação. Ex.: 70; com adamant seria 80 */
  readonly score: number
  /** caixa da espécie na tier list, normal ou shiny conforme o exemplar */
  readonly tier: Tier
  /** ESTIMADO: mainStats. Ex.: ATQ, DEF, VIDA, DEF.ESP */
  readonly keyStats: readonly Stat[]
  /** os de keyStats com IV alto (HIGH_IV). Ex.: ATQ (29) e VIDA (30) */
  readonly strengths: readonly Stat[]
  /** os de keyStats com IV baixo (LOW_IV). Ex.: DEF (7) */
  readonly weaknesses: readonly Stat[]
}

export function evaluate(species: Species, specimen: Specimen): Evaluation {
  const { ivs, rarity, nature, shiny } = specimen
  const stats = computeStats(species, specimen)
  const weight = weights(species)
  const fit = ivFit(weight, ivs)
  const delta = natureDelta(weight, nature)
  const keyStats = mainStats(weight)

  return {
    species,
    stats: { ...stats, hp: stats.hp * HP_FACTOR },
    ivFit: fit,
    power: computePower(stats, rarity),
    genetics: rarity > GENETICS_MAX_RARITY ? 'sem cálculo' : computeGenetics(species.base, specimen),
    natureFit: natureFit(delta),
    score: score(fit, delta),
    tier: species.tiers[shiny ? 'shiny' : 'normal'],
    keyStats,
    strengths: keyStats.filter((s) => ivs[s] >= HIGH_IV),
    weaknesses: keyStats.filter((s) => ivs[s] <= LOW_IV),
  }
}
