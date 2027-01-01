import { LIMITS, MODES, RARITIES } from '@/engine/pokemon/pokemon.constants'
import { isNature, NATURE_NAMES } from '@/engine/pokemon/pokemon.helpers'
import { RARITY_COLORS, SHINY_COLOR } from '@/ui/shared/colors.constants'
import { cssVars } from '@/ui/shared/dom.helpers'
import { NumberField } from '@/ui/shared/number-field.component'
import { IvSliders } from './iv-sliders.component'
import { useSpecimen } from './specimen.context'
import { natureLabel } from './specimen.helpers'
import { FIELD } from './specimen.styles'

const TOGGLE =
  'key px-3.5 py-1.5 text-tone aria-pressed:border-ink! aria-pressed:bg-(--c)! aria-pressed:text-[#14122a]! aria-pressed:font-extrabold'

export function SpecimenForm() {
  const { specimen, update, setLevel } = useSpecimen()
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[15px] text-muted">Combate</span>
        {MODES.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            className={TOGGLE}
            aria-pressed={specimen.mode === id}
            style={cssVars({ '--c': 'var(--color-acc)' })}
            onClick={() => update({ mode: id })}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {RARITIES.map(({ name, mult }) => (
          <button
            key={name}
            type="button"
            className={TOGGLE}
            aria-pressed={specimen.rarity === mult}
            style={cssVars({ '--c': RARITY_COLORS[name] })}
            onClick={() => update({ rarity: mult })}
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          className={TOGGLE}
          aria-pressed={specimen.shiny}
          style={cssVars({ '--c': SHINY_COLOR })}
          onClick={() => update({ shiny: !specimen.shiny })}
        >
          ✦ Shiny
        </button>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
        <div className="grid gap-1.5 text-[15px] text-muted">
          <label htmlFor="level">Nível</label>
          <NumberField id="level" className={FIELD} limit={LIMITS.level} value={specimen.level} onCommit={setLevel} />
        </div>
        <label className="grid gap-1.5 text-[15px] text-muted">
          Natureza
          <select
            className={FIELD}
            value={specimen.nature}
            onChange={({ target }) => isNature(target.value) && update({ nature: target.value })}
          >
            {NATURE_NAMES.map((nature) => (
              <option key={nature} value={nature}>
                {natureLabel(nature)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <IvSliders />
    </>
  )
}
