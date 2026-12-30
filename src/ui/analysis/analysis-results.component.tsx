import { STATS } from '../../engine/pokemon/pokemon.constants'
import type { Species, Specimen } from '../../engine/pokemon/pokemon.types'
import { useAnalysis } from './analysis.hook'
import { Comparison } from './comparison.component'
import { ResultCard } from './result-card.component'
import { Verdict } from './verdict.component'

export function AnalysisResults({ species, specimen }: { species: Species; specimen: Specimen }) {
  const { results, recommendation } = useAnalysis(species, specimen)
  const maxStat = Math.max(1, ...results.flatMap((r) => STATS.map((stat) => r.stats[stat])))
  const hasEvolutions = results.length > 1

  return (
    <>
      <Verdict recommendation={recommendation} shiny={specimen.shiny} />
      {hasEvolutions && <Comparison results={results} />}
      <section className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4.5 perspective-[1200px]">
        {results.map((result, index) => (
          <ResultCard
            key={result.species.slug}
            result={result}
            current={index === 0}
            shiny={specimen.shiny}
            maxStat={maxStat}
          />
        ))}
      </section>
      <p className="text-sm text-muted">
        * Estimativa do Sigmetrics, não é regra do jogo. Fórmulas lidas da wiki e ainda não conferidas no jogo.
        {hasEvolutions &&
          ' Evoluções vindas dos jogos tradicionais: seguem a regra tradicional; pedras e níveis do Sigma não foram conferidos.'}
      </p>
    </>
  )
}
