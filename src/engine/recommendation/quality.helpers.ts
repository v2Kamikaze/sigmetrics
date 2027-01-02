import type * as Calc from '@/engine/calc'
import type { Specimen } from '@/engine/pokemon/pokemon.types'
import { minScore, tierRank } from './tier.helpers'

export type QualityLabel = 'Ótimo' | 'Bom' | 'Mediano' | 'Ruim'

export interface Quality {
  readonly label: QualityLabel
  readonly detail: string
}

/** nota a partir da qual os IVs contam como ótimos: três quartos do caminho até o perfeito */
const GREAT_SCORE = 75

/**
 * Ponto do selo pela tier: -1 baixa, 0 média ou desconhecida, 1 alta.
 * Motivo: o mesmo exemplar vale mais numa espécie melhor.
 */
function tierPoints(tier: Calc.Evaluation['tier']): number {
  if (tier === 'Unranked' || tier === 'sem caixa') return 0
  if (tierRank(tier) <= tierRank('Tier 2')) return 1
  return tierRank(tier) >= tierRank('Tier 5') ? -1 : 0
}

/** Ponto do selo pela raridade, que multiplica os atributos: Épico ou mais soma, Fraco e Comum tiram. */
const rarityPoints = (rarity: Specimen['rarity']) => (rarity >= 1.6 ? 1 : rarity < 1.2 ? -1 : 0)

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
  return { label: points >= 2 ? 'Ótimo' : points >= 0 ? 'Bom' : 'Mediano', detail }
}
