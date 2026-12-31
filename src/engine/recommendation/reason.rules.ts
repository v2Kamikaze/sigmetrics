// Motivos listados no veredito, na ordem em que aparecem.
import { statNames } from './recommendation.context'
import { all, when } from './rule.helpers'

const mainStats = when(
  () => true,
  ({ best }) => `Atributos principais de ${best.species.name}: ${statNames(best.keyStats, ', ')}.`,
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
  ({ best, current }) => {
    const change = best.power > current.power ? 'sobe' : best.power < current.power ? 'cai' : 'continua'
    const values = change === 'continua' ? `em ${best.power}` : `de ${current.power} para ${best.power}`
    return `Evoluindo para ${best.species.name} no mesmo nível, o POWER ${change} ${values}.`
  },
)

const otherPaths = when(
  ({ finals, tied }) => finals.length > tied.length,
  ({ finals, tied }) => {
    const behind = finals.filter((e) => !tied.includes(e)).map((e) => `${e.species.name} (${e.score})`)
    return `Ficam atrás: ${behind.join(', ')}.`
  },
)

export const reasonRule = all(mainStats, goodIvs, badIvs, nature, powerGain, otherPaths)
