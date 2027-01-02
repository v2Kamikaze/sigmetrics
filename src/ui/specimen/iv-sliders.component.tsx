import { LIMITS, STAT_LABELS, STATS } from '@/engine/pokemon/pokemon.constants'
import { mapStats, sumStats } from '@/engine/pokemon/pokemon.helpers'
import { Eyebrow } from '@/ui/shared/eyebrow.component'
import { NumberField } from '@/ui/shared/number-field.component'
import { useSpecimen } from './specimen.context'
import { INITIAL_SPECIMEN } from './specimen.helpers'
import { FIELD } from './specimen.styles'

const MAX_TOTAL = STATS.length * LIMITS.iv.max
const IV_SHORTCUTS = [0, 16, LIMITS.iv.max]
const SHORTCUT = 'key px-2.5 py-1 text-sm'

export function IvSliders() {
  const {
    specimen: { ivs },
    setIv,
    update,
  } = useSpecimen()
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Eyebrow>
          IVs · total {sumStats((stat) => ivs[stat])}/{MAX_TOTAL}
        </Eyebrow>
        <span className="ml-auto flex flex-wrap gap-2">
          {IV_SHORTCUTS.map((iv) => (
            <button key={iv} type="button" className={SHORTCUT} onClick={() => update({ ivs: mapStats(() => iv) })}>
              Todos {iv}
            </button>
          ))}
          <button type="button" className={SHORTCUT} onClick={() => update(INITIAL_SPECIMEN)}>
            Restaurar
          </button>
        </span>
      </div>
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
            <NumberField
              className={FIELD}
              limit={LIMITS.iv}
              value={ivs[stat]}
              label={`IV ${STAT_LABELS[stat]}`}
              onCommit={(iv) => setIv(stat, iv)}
            />
          </label>
        ))}
      </div>
    </>
  )
}
