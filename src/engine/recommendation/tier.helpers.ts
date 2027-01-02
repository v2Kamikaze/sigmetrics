import { TIERS } from '@/engine/pokemon/pokemon.constants'
import type { Tier } from '@/engine/pokemon/pokemon.types'

/** Quanto menor, melhor: a ordem de TIERS vai da melhor caixa para a pior. */
export const tierRank = (tier: Tier): number => TIERS.indexOf(tier)

/**
 * ESTIMADO: nota mínima para valer o investimento: 35, 45 ou 55.
 *
 * Motivo: uma espécie de tier alta continua boa com IVs medianos; numa de tier baixa, só um
 * exemplar acima da média compensa os recursos gastos. Sem tier conhecida, fica o valor do meio.
 */
export function minScore(tier: Tier): number {
  if (tier === 'Unranked' || tier === 'sem caixa') return 45
  if (tierRank(tier) <= tierRank('Tier 2')) return 35
  return tierRank(tier) >= tierRank('Tier 5') ? 55 : 45
}
