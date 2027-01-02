import type { Species, Specimen, Stat, Stats, Tier } from '../pokemon/pokemon.types'
import { GENETICS_MAX_RARITY, HIGH_IV, HP_FACTOR, LOW_IV } from './constants'
import { ivFit, mainStats, type NatureFit, natureDelta, natureFit, score, weights } from './fit'
import { computeGenetics } from './genetics'
import { computePower, computeStats } from './stats'

/**
 * Resultado da avaliação de um exemplar numa espécie.
 * Nos exemplos: Tyranitar Lendário, nível 319, quirky, IVs 30/29/7/27/14/27
 * (VIDA, ATQ, DEF, ATQ.ESP, DEF.ESP, VEL).
 * "peso" é o de weights(); o que está marcado como ESTIMADO é do Sigmetrics, não é regra do jogo.
 */
export interface Evaluation {
  readonly species: Species
  /**
   * Os seis atributos como aparecem na ficha: computeStats, com a VIDA × HP_FACTOR.
   * Ex.: 19968, 1082, 830, 794, 783, 547.
   */
  readonly stats: Stats
  /** Soma dos atributos, com a VIDA sem HP_FACTOR, × raridade. Ex.: 4868 × 1,8 = 8762. */
  readonly power: number
  /**
   * De 0 a 100, quanto o exemplar chega do teto da espécie (ver computeGenetics). Ex.: 95.
   * A fórmula conhecida vai só até a raridade Lendário.
   */
  readonly genetics: number | 'sem cálculo'
  /**
   * ESTIMADO, de 0 a 100: quanto os IVs altos caem nos atributos que importam.
   * soma(peso × IV) ÷ (31 × soma dos pesos). Ex.: 70.
   */
  readonly ivFit: number
  /**
   * delta = peso do atributo que a natureza sobe − peso do que ela desce (0 nas neutras).
   * Acima de 0,2 'favorece'; abaixo de −0,2 'prejudica'; senão 'neutra'. Ex.: quirky, delta 0, 'neutra'.
   */
  readonly natureFit: NatureFit
  /** ESTIMADO: a nota da recomendação, ivFit + delta × 12, entre 0 e 100. Ex.: 70. Com adamant seria 80. */
  readonly score: number
  /** Caixa da espécie na tier list, normal ou shiny conforme o exemplar. Ex.: 'Tier 2'. */
  readonly tier: Tier
  /** ESTIMADO: os três atributos de maior peso e quem empatar com o terceiro. Ex.: ATQ, DEF, VIDA, DEF.ESP. */
  readonly keyStats: readonly Stat[]
  /** Os de keyStats com IV 24 ou mais. Ex.: ATQ (29) e VIDA (30). */
  readonly strengths: readonly Stat[]
  /** Os de keyStats com IV 10 ou menos. Ex.: DEF (7). */
  readonly weaknesses: readonly Stat[]
}

/** Junta todas as contas de um exemplar numa espécie. */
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
