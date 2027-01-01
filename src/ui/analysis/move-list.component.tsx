import type { Move } from '@/engine/pokemon/pokemon.types'
import { TYPE_COLORS } from '@/ui/shared/colors.constants'
import { cssVars } from '@/ui/shared/dom.helpers'

const CATEGORY_LABELS: Record<Move['category'], string> = { PHYSICAL: 'físico', SPECIAL: 'especial' }

const seconds = (milliseconds: number) => `${(milliseconds / 1000).toLocaleString('pt-BR')} s`

/** Golpes da espécie; os que o exemplar ainda não alcançou aparecem apagados. */
export function MoveList({ moves, level }: { moves: readonly Move[]; level: number }) {
  const sorted = [...moves].sort((a, b) => a.learnLevel - b.learnLevel || b.power - a.power)

  return (
    <details className="mt-3 border-t border-line pt-2">
      <summary className="cursor-pointer text-[15px] font-bold">Golpes ({moves.length})</summary>
      <ul className="mt-2 grid gap-2">
        {sorted.map((move) => (
          <li key={move.name} className={`text-[13px] ${move.learnLevel > level ? 'opacity-50' : ''}`}>
            <span className="flex justify-between gap-2">
              <b>{move.name}</b>
              <span>{move.power > 0 ? move.power : 'status'}</span>
            </span>
            <span className="flex flex-wrap gap-x-2 text-muted">
              <span className="text-tone" style={cssVars({ '--c': TYPE_COLORS[move.type] })}>
                {move.type}
              </span>
              <span>{CATEGORY_LABELS[move.category]}</span>
              <span>recarga {seconds(move.cooldownMs)}</span>
              {move.learnLevel > level && <span>nível {move.learnLevel}</span>}
            </span>
          </li>
        ))}
        {moves.length === 0 && <li className="text-[13px] text-muted">Nenhum golpe cadastrado.</li>}
      </ul>
    </details>
  )
}
