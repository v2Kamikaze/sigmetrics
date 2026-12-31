// Motivos listados no veredito, na ordem em que aparecem.
import { STATS } from '@/engine/pokemon/pokemon.constants'
import { statNames } from './recommendation.context'
import { all, when } from './rule.helpers'

const mainStats = when(
  () => true,
  ({ best }) => {
    const highest = [...STATS].sort((a, b) => best.stats[b] - best.stats[a]).slice(0, 2)
    return `Atributos principais de ${best.species.name}: ${statNames(highest)}.`
  },
)

const goodIvs = when(
  ({ best }) => best.strengths.length > 0,
  ({ best }) => `IVs altos onde importa: ${statNames(best.strengths, ', ')}.`,
)

const badIvs = when(
  ({ best }) => best.weaknesses.length > 0,
  ({ best }) => `IVs baixos que pesam: ${statNames(best.weaknesses, ', ')}.`,
)

const nature = when(
  () => true,
  ({ best }) => `A natureza ${best.natureFit === 'neutra' ? 'quase não interfere' : `${best.natureFit} essa forma`}.`,
)

const powerGain = when(
  ({ best, current }) => best !== current,
  ({ best, current }) => `POWER vai de ${current.power} para ${best.power} no mesmo nível.`,
)

const otherPaths = when(
  ({ finals, tied }) => finals.length > tied.length,
  ({ finals, tied }) => {
    const behind = finals.filter((e) => !tied.includes(e)).map((e) => `${e.species.name} (${e.score})`)
    return `Ficam atrás: ${behind.join(', ')}.`
  },
)

export const reasonRule = all(mainStats, goodIvs, badIvs, nature, powerGain, otherPaths)
