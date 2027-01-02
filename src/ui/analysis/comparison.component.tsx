import type { Evaluation } from '@/engine/evaluation.helpers'
import { STAT_LABELS, STATS } from '@/engine/pokemon/pokemon.constants'
import { Panel } from '@/ui/shared/panel.component'

const ROWS: [string, (result: Evaluation) => number][] = [
  ['Nota', (r) => r.score],
  ['POWER', (r) => r.power],
  ['Encaixe IV', (r) => r.ivFit],
  ...STATS.map((stat): [string, (r: Evaluation) => number] => [STAT_LABELS[stat], (r) => r.stats[stat]]),
]

const CELL = 'border-b border-line px-2.5 py-1.5 text-right whitespace-nowrap'

type ComparisonProps = {
  results: readonly Evaluation[]
}

export function Comparison({ results }: ComparisonProps) {
  return (
    <Panel title="Comparação">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr>
              <th className={CELL} />
              {results.map(({ species }) => (
                <th key={species.slug} className={CELL}>
                  {species.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, value]) => {
              const values = results.map(value)
              const highest = Math.max(...values)
              const allEqual = highest === Math.min(...values)
              return (
                <tr key={label}>
                  <th scope="row" className={`${CELL} text-left! font-normal text-muted`}>
                    {label}
                  </th>
                  {results.map((result) => {
                    const difference = value(result) - Number(values[0])
                    return (
                      <td
                        key={result.species.slug}
                        className={`${CELL} ${value(result) === highest && !allEqual ? 'font-semibold text-acc' : ''}`}
                      >
                        {value(result).toLocaleString('pt-BR')}
                        {difference !== 0 && (
                          <small className={`ml-1.5 text-[13px] ${difference > 0 ? 'text-good' : 'text-bad'}`}>
                            {difference > 0 ? '+' : ''}
                            {difference.toLocaleString('pt-BR')}
                          </small>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}
