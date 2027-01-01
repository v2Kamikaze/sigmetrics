import { TIERS } from '@/engine/pokemon/pokemon.constants'
import type { Tier } from '@/engine/pokemon/pokemon.types'

/** Quanto menor, melhor: a ordem de TIERS vai da melhor caixa para a pior. */
export const tierRank = (tier: Tier): number => TIERS.indexOf(tier)

/**
 * ESTIMADO: encaixe mínimo para valer o investimento.
 * Caixa alta tolera IVs piores; caixa baixa exige IVs melhores.
 */
export function minScore(tier: Tier): number {
  if (tier === 'Unranked' || tier === 'sem caixa') return 45
  if (tierRank(tier) <= tierRank('Tier 2')) return 35
  return tierRank(tier) >= tierRank('Tier 5') ? 55 : 45
}
