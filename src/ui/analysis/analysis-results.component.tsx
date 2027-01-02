import { STATS } from '@/engine/pokemon/pokemon.constants'
import type { Species, Specimen } from '@/engine/pokemon/pokemon.types'
import { useAnalysis } from './analysis.hook'
import { barValue } from './bars.helpers'
import { Comparison } from './comparison.component'
import { ResultCard } from './result-card.component'
import { Verdict } from './verdict.component'

/** Uma ou duas cartas ficam grandes; de três em diante, três por linha, ocupando toda a largura. */
function columns(cards: number) {
  if (cards === 1) return 'grid-cols-[minmax(0,600px)]'
  if (cards === 2) return 'grid-cols-1 sm:grid-cols-2'
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
}

type AnalysisResultsProps = {
  species: Species
  specimen: Specimen
}

export function AnalysisResults({ species, specimen }: AnalysisResultsProps) {
  const { results, recommendation } = useAnalysis(species, specimen)
  const maxStat = Math.max(1, ...results.flatMap((r) => STATS.map((stat) => barValue(r.stats, stat))))
  const hasEvolutions = results.length > 1

  return (
    <>
      <Verdict recommendation={recommendation} shiny={specimen.shiny} />
      {hasEvolutions && <Comparison results={results} />}
      <section className={`grid items-start justify-center gap-4.5 ${columns(results.length)}`}>
        {results.map((result, index) => (
          <ResultCard
            key={result.species.slug}
            result={result}
            current={index === 0}
            specimen={specimen}
            maxStat={maxStat}
          />
        ))}
      </section>
    </>
  )
}
