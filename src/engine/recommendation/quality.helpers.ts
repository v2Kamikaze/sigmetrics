import type { Evaluation } from '@/engine/evaluation.helpers'
import type { Specimen } from '@/engine/pokemon/pokemon.types'
import { minScore, tierRank } from './tier.helpers'

export type QualityLabel = 'Ótimo' | 'Bom' | 'Mediano' | 'Ruim'

export interface Quality {
  readonly label: QualityLabel
  readonly detail: string
}

/** encaixe a partir do qual os IVs contam como ótimos */
const GREAT_SCORE = 75

/** -1 caixa baixa, 0 média ou desconhecida, 1 alta */
function tierPoints(tier: Evaluation['tier']): number {
  if (tier === 'Unranked' || tier === 'sem caixa') return 0
  if (tierRank(tier) <= tierRank('Tier 2')) return 1
  return tierRank(tier) >= tierRank('Tier 5') ? -1 : 0
}

const rarityPoints = (rarity: Specimen['rarity']) => (rarity >= 1.6 ? 1 : rarity < 1.2 ? -1 : 0)

/**
 * ESTIMADO: nota geral do exemplar na forma recomendada.
 * IVs abaixo do mínimo da tier já o reprovam; acima dele, tier e raridade sobem ou descem a nota.
 */
export function rateQuality({ score, tier }: Evaluation, { rarity }: Specimen): Quality {
  const ivs = score >= GREAT_SCORE ? 'ótimos' : score >= minScore(tier) ? 'razoáveis' : 'fracos'
  const rarityText = { 1: 'alta', 0: 'média', [-1]: 'baixa' }[rarityPoints(rarity)]
  const detail = `IVs e natureza ${ivs}, raridade ${rarityText}.`

  if (ivs === 'fracos') return { label: 'Ruim', detail }
  const points = (ivs === 'ótimos' ? 1 : 0) + tierPoints(tier) + rarityPoints(rarity)
  return { label: points >= 2 ? 'Ótimo' : points >= 0 ? 'Bom' : 'Mediano', detail }
}
