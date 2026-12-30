import { LIMITS, STAT_LABELS, STATS } from '../../engine/pokemon/pokemon.constants'
import { sumStats } from '../../engine/pokemon/pokemon.helpers'
import { Eyebrow } from '../shared/eyebrow.component'
import { useSpecimen } from './specimen.context'
import { FIELD } from './specimen.styles'

const MAX_TOTAL = STATS.length * LIMITS.iv.max

export function IvSliders() {
  const {
    specimen: { ivs },
    setIv,
  } = useSpecimen()
  return (
    <>
      <Eyebrow>
        IVs · total {sumStats((stat) => ivs[stat])}/{MAX_TOTAL}
      </Eyebrow>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-2.5">
        {STATS.map((stat) => (
          <label key={stat} className="grid grid-cols-[70px_1fr_66px] items-center gap-2.5 text-sm">
            <span>{STAT_LABELS[stat]}</span>
            <input
              type="range"
              className="w-full accent-acc"
              {...LIMITS.iv}
              value={ivs[stat]}
              onChange={(event) => setIv(stat, Number(event.target.value))}
            />
            <input
              type="number"
              className={FIELD}
              {...LIMITS.iv}
              value={ivs[stat]}
              aria-label={`IV ${STAT_LABELS[stat]}`}
              onChange={(event) => setIv(stat, Number(event.target.value))}
            />
          </label>
        ))}
      </div>
    </>
  )
}
