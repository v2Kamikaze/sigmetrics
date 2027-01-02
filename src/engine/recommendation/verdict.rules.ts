// Decide o veredito. A primeira regra que se aplica vence, então a ordem importa.
import { TIE_MARGIN } from './constants'
import { minScore } from './quality'
import { statNames } from './recommendation.context'
import { firstOf, when } from './rule.helpers'

export type VerdictKind = 'skip' | 'keep' | 'tie' | 'either' | 'evolve'

export interface Verdict {
  readonly kind: VerdictKind
  /** motivos que aparecem no topo */
  readonly reasons: readonly string[]
}

const verdict = (kind: VerdictKind, ...reasons: string[]): Verdict => ({ kind, reasons })

const poorFit = when(
  ({ best }) => best.score < minScore(best.tier),
  () => verdict('skip'),
)

const nothingToEvolve = when(
  ({ finals }) => finals.length === 0,
  () => verdict('keep'),
)

const tiedPaths = when(
  ({ tied }) => tied.length > 1,
  () => verdict('tie'),
)

const sameScoreTradeoff = when(
  ({ isTradeoff, scoreDiff }) => isTradeoff && Math.abs(scoreDiff) <= TIE_MARGIN,
  ({ gains, losses, best, current }) =>
    verdict(
      'either',
      `Depende do que você quer: ${statNames(gains)} (${best.species.name}) ou ${statNames(losses)} (${current.species.name}).`,
    ),
)

const worseTradeoff = when(
  ({ isTradeoff, scoreDiff }) => isTradeoff && scoreDiff < -TIE_MARGIN,
  ({ gains, losses, best, current }) =>
    verdict(
      'keep',
      `${best.species.name} ganha ${statNames(gains)}, mas perde ${statNames(losses)} e aproveita pior os IVs (${best.score} contra ${current.score}).`,
    ),
)

const strongerButWorseFit = when(
  ({ scoreDiff, losses }) => scoreDiff < -TIE_MARGIN && losses.length === 0,
  ({ best, current }) =>
    verdict(
      'evolve',
      `A nota cai de ${current.score} para ${best.score} porque os IVs encaixam menos em ${best.species.name}, mas nenhum atributo diminui.`,
    ),
)

export const verdictRule = firstOf(
  poorFit,
  nothingToEvolve,
  tiedPaths,
  sameScoreTradeoff,
  worseTradeoff,
  strongerButWorseFit,
)

/** quando nenhuma regra se aplica */
export const DEFAULT_VERDICT = verdict('evolve')
