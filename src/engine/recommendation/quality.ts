import type * as Calc from '@/engine/calc'
import { TIERS } from '@/engine/pokemon/pokemon.constants'
import type { Specimen, Tier } from '@/engine/pokemon/pokemon.types'
import {
  GOOD_POINTS,
  GREAT_POINTS,
  GREAT_SCORE,
  HIGH_TIER,
  LOW_TIER,
  MIN_SCORE_HIGH_TIER,
  MIN_SCORE_LOW_TIER,
  MIN_SCORE_MID_TIER,
  QUALITY_HIGH_RARITY,
  QUALITY_LOW_RARITY,
} from './constants'

/** Quanto menor, melhor: a ordem de TIERS vai da melhor caixa para a pior. */
export const tierRank = (tier: Tier): number => TIERS.indexOf(tier)

/**
 * ESTIMADO: nota mínima para valer o investimento (os motivos estão em constants.ts).
 */
export function minScore(tier: Tier): number {
  if (tier === 'Unranked' || tier === 'sem caixa') return MIN_SCORE_MID_TIER
  if (tierRank(tier) <= tierRank(HIGH_TIER)) return MIN_SCORE_HIGH_TIER
  return tierRank(tier) >= tierRank(LOW_TIER) ? MIN_SCORE_LOW_TIER : MIN_SCORE_MID_TIER
}

export type QualityLabel = 'Ótimo' | 'Bom' | 'Mediano' | 'Ruim'

export interface Quality {
  readonly label: QualityLabel
  readonly detail: string
}

/**
 * Ponto do selo pela tier: -1 baixa, 0 média ou desconhecida, 1 alta.
 * Motivo: o mesmo exemplar vale mais numa espécie melhor.
 */
function tierPoints(tier: Calc.Evaluation['tier']): number {
  if (tier === 'Unranked' || tier === 'sem caixa') return 0
  if (tierRank(tier) <= tierRank(HIGH_TIER)) return 1
  return tierRank(tier) >= tierRank(LOW_TIER) ? -1 : 0
}

/** Ponto do selo pela raridade, que multiplica os atributos: Épico ou mais soma, Fraco e Comum tiram. */
const rarityPoints = (rarity: Specimen['rarity']) =>
  rarity >= QUALITY_HIGH_RARITY ? 1 : rarity < QUALITY_LOW_RARITY ? -1 : 0

/**
 * ESTIMADO: o selo do exemplar na forma recomendada.
 *
 * IVs abaixo do mínimo da tier dão 'Ruim' direto: tier e raridade não consertam IV no lugar errado.
 * Acima dele, somam-se três pontos (IVs ótimos, tier, raridade): 2 ou mais é 'Ótimo', para exigir
 * pelo menos duas qualidades; 0 ou 1 é 'Bom'; negativo é 'Mediano'.
 */
export function rateQuality({ score, tier }: Calc.Evaluation, { rarity }: Specimen): Quality {
  const ivs = score >= GREAT_SCORE ? 'ótimos' : score >= minScore(tier) ? 'razoáveis' : 'fracos'
  const rarityText = { 1: 'alta', 0: 'média', [-1]: 'baixa' }[rarityPoints(rarity)]
  const detail = `IVs e natureza ${ivs}, raridade ${rarityText}.`

  if (ivs === 'fracos') return { label: 'Ruim', detail }
  const points = (ivs === 'ótimos' ? 1 : 0) + tierPoints(tier) + rarityPoints(rarity)
  return { label: points >= GREAT_POINTS ? 'Ótimo' : points >= GOOD_POINTS ? 'Bom' : 'Mediano', detail }
}
