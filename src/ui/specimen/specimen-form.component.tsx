import { LIMITS, RARITIES } from '../../engine/pokemon/pokemon.constants'
import { isNature, NATURE_NAMES } from '../../engine/pokemon/pokemon.helpers'
import { RARITY_COLORS, SHINY_COLOR } from '../shared/colors.constants'
import { cssVars } from '../shared/dom.helpers'
import { IvSliders } from './iv-sliders.component'
import { useSpecimen } from './specimen.context'
import { natureLabel } from './specimen.helpers'
import { FIELD } from './specimen.styles'

const TOGGLE =
  'rounded-xs border border-line px-3.5 py-1.5 text-(--c) aria-pressed:border-(--c) aria-pressed:bg-(--c)/18 aria-pressed:shadow-[0_0_16px_-4px_var(--c)]'

export function SpecimenForm() {
  const { specimen, update, setLevel } = useSpecimen()
  return (
    <>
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
        <label className="grid gap-1.5 text-[15px] text-muted">
          Nível
          <input
            className={FIELD}
            type="number"
            {...LIMITS.level}
            value={specimen.level}
            onChange={(event) => setLevel(Number(event.target.value))}
          />
        </label>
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
