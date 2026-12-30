// Restrições: quais evoluções este exemplar consegue fazer, conforme as condições cadastradas nos dados.
import { computeStats, type Evaluation } from '@/engine/evaluation.helpers'
import { getStatRequirements } from '@/engine/pokemon/pokemon.repository'
import type { Specimen } from '@/engine/pokemon/pokemon.types'

const SIGNS: Record<number, string> = { [-1]: '<', 0: '=', 1: '>' }

/** Regra tradicional (adotada por decisão do projeto): ATQ x DEF no nível mínimo da evolução ou acima. */
export function restrictEvolutions(current: Evaluation, evolutions: readonly Evaluation[], specimen: Specimen) {
  const checked = evolutions.map((evolution) => {
    const checks = getStatRequirements(current.species.id, evolution.species.id).map(({ relation, minLevel }) => {
      const level = Math.max(minLevel, specimen.level)
      const { atk, def } = computeStats(current.species, { ...specimen, level })
      return {
        met: Math.sign(atk - def) === relation,
        reason: `Este ${current.species.name} só pode virar ${evolution.species.name}: ATQ ${atk} ${SIGNS[relation]} DEF ${def} no nível ${level}.`,
      }
    })
    return { evolution, checks }
  })
  const allowed = checked.filter(({ checks }) => checks.every((check) => check.met))

  return {
    options: allowed.map(({ evolution }) => evolution),
    reasons: allowed.flatMap(({ checks }) => checks.map((check) => check.reason)),
  }
}
