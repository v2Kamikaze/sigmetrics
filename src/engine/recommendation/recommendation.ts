import type * as Calc from '@/engine/calc'
import type { NonEmpty, Specimen } from '@/engine/pokemon/pokemon.types'
import { COLLECTIBLE_RARITY } from './constants'
import { type Quality, rateQuality } from './quality'
import { reasonRule } from './reason.rules'
import { buildContext, type RecommendationContext } from './recommendation.context'
import { DEFAULT_VERDICT, type VerdictKind, verdictRule } from './verdict.rules'

export interface Recommendation {
  readonly title: string
  readonly evolves: boolean
  readonly kind: VerdictKind
  /** forma que o veredito aponta */
  readonly best: Calc.Evaluation
  /** formas em destaque (mais de uma em empate) */
  readonly winners: NonEmpty<Calc.Evaluation>
  readonly reasons: readonly string[]
  readonly worthCollecting: boolean
  readonly quality: Quality
}

interface Outcome {
  readonly target: (context: RecommendationContext) => Calc.Evaluation
  readonly winners: (context: RecommendationContext) => NonEmpty<Calc.Evaluation>
  readonly title: (names: string) => string
}

const tiedForms = ({ tied, current }: RecommendationContext): NonEmpty<Calc.Evaluation> => {
  const [leader = current, ...rest] = tied
  return [leader, ...rest]
}
const bestForm = ({ best }: RecommendationContext) => best

/** Como cada veredito é apresentado. */
const OUTCOMES: Record<VerdictKind, Outcome> = {
  skip: { target: bestForm, winners: tiedForms, title: () => 'Não investir: procure outro exemplar' },
  keep: { target: (c) => c.current, winners: (c) => [c.current], title: (names) => `Manter como ${names}` },
  tie: { target: bestForm, winners: tiedForms, title: (names) => `Empate: ${names}` },
  either: { target: bestForm, winners: (c) => [c.current, c.best], title: (names) => `Tanto faz: ${names}` },
  evolve: { target: bestForm, winners: tiedForms, title: (names) => `Evoluir para ${names}` },
}

/** ESTIMADO: recomendação do Sigmetrics. O primeiro item da linha é a forma atual. */
export function recommend(line: NonEmpty<Calc.Evaluation>, specimen: Specimen): Recommendation {
  const context = buildContext(line, specimen)
  const [verdict = DEFAULT_VERDICT] = verdictRule(context)
  const outcome = OUTCOMES[verdict.kind]
  const winners = outcome.winners(context)
  const names = winners.map((w) => w.species.name).join(' ou ')
  // sem evolução não há o que decidir: o título é só o nome
  const evolves = line.length > 1

  return {
    kind: verdict.kind,
    title: !evolves && verdict.kind === 'keep' ? names : outcome.title(names),
    evolves,
    best: outcome.target(context),
    winners,
    reasons: [...context.restrictionReasons, ...verdict.reasons, ...reasonRule(context)],
    worthCollecting: specimen.shiny || specimen.rarity >= COLLECTIBLE_RARITY,
    quality: rateQuality(outcome.target(context), specimen),
  }
}
