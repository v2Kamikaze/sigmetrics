import { defenses, type Matchup } from '@/engine/pokemon/advantage.repository'
import { TYPE_LABELS } from '@/engine/pokemon/pokemon.constants'
import type { PokemonType } from '@/engine/pokemon/pokemon.types'
import { TYPE_COLORS } from '@/ui/shared/colors.constants'
import { cssVars } from '@/ui/shared/dom.helpers'
import { Hint } from '@/ui/shared/hint.component'

const EFFECTS: Record<number, string> = {
  4: 'leva 4 vezes mais dano',
  2: 'leva 2 vezes mais dano',
  0.5: 'leva metade do dano',
  0.25: 'leva um quarto do dano',
  0: 'não leva dano',
}

type RowProps = {
  label: string
  matchups: readonly Matchup[]
}

function Row({ label, matchups }: RowProps) {
  if (matchups.length === 0) return null
  return (
    <div className="relative flex flex-wrap items-center gap-1">
      <span className="text-muted">{label}</span>
      {matchups.map(({ type, factor }) => (
        <span key={type} className="text-tone" style={cssVars({ '--c': TYPE_COLORS[type] })}>
          <Hint
            text={`De golpes do tipo ${TYPE_LABELS[type]}, ${EFFECTS[factor]}.`}
            className="rounded-xs border border-(--c) px-1"
          >
            {TYPE_LABELS[type]}
          </Hint>
        </span>
      ))}
    </div>
  )
}

type DefensesProps = {
  types: readonly PokemonType[]
}

export function Defenses({ types }: DefensesProps) {
  const { weak, resists, immune } = defenses(types)
  return (
    <div className="mt-3 grid gap-1.5 border-t border-line pt-2 text-[13px]">
      <Row label="é fraco contra" matchups={weak} />
      <Row label="resistente contra" matchups={resists} />
      <Row label="imune contra" matchups={immune} />
    </div>
  )
}
