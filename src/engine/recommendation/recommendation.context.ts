import type * as Calc from '@/engine/calc'
import { STAT_LABELS, STATS } from '@/engine/pokemon/pokemon.constants'
import { evolvesWithin } from '@/engine/pokemon/pokemon.repository'
import type { NonEmpty, Specimen, Stat } from '@/engine/pokemon/pokemon.types'
import { restrictEvolutions } from './evolution.rules'
import { tierRank } from './tier.helpers'

/**
 * Diferença de nota que conta como empate. A nota é estimativa: poucos pontos não bastam
 * para dizer que um caminho é melhor que outro.
 */
export const TIE_MARGIN = 3

export const statNames = (stats: readonly Stat[], separator = ' e ') =>
  stats.map((stat) => STAT_LABELS[stat]).join(separator)

/** Tudo que as regras podem consultar. Se uma regra nova precisar de outro dado, acrescente aqui. */
export function buildContext(line: NonEmpty<Calc.Evaluation>, specimen: Specimen) {
  const [current, ...evolutions] = line
  const restriction = restrictEvolutions(current, evolutions, specimen)

  // só formas finais disputam: primeiro a melhor tier, depois o encaixe dos IVs
  const ids = new Set(line.map((e) => e.species.id))
  const finals = restriction.options
    .filter((e) => !evolvesWithin(e.species.id, ids))
    .sort((a, b) => tierRank(a.tier) - tierRank(b.tier) || b.score - a.score || b.power - a.power)
  const [best = current] = finals
  const tied = finals.filter((e) => e.tier === best.tier && best.score - e.score <= TIE_MARGIN)
  const gains = STATS.filter((stat) => best.stats[stat] > current.stats[stat])
  const losses = STATS.filter((stat) => best.stats[stat] < current.stats[stat])

  return {
    specimen,
    current,
    best,
    finals,
    tied,
    gains,
    losses,
    scoreDiff: best.score - current.score,
    /** há um único destino, e ele ganha uns atributos e perde outros */
    isTradeoff: finals.length > 0 && tied.length === 1 && gains.length > 0 && losses.length > 0,
    restrictionReasons: restriction.reasons,
  }
}

export type RecommendationContext = ReturnType<typeof buildContext>
