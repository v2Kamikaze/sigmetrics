import { strongAgainst } from '@/engine/pokemon/advantage.repository'
import type { Move, PokemonType } from '@/engine/pokemon/pokemon.types'
import { TYPE_COLORS } from '@/ui/shared/colors.constants'
import { cssVars } from '@/ui/shared/dom.helpers'

const CATEGORY_LABELS: Record<Move['category'], string> = { PHYSICAL: 'físico', SPECIAL: 'especial' }

const seconds = (milliseconds: number) => `${(milliseconds / 1000).toLocaleString('pt-BR')} s`

const CHIP = 'rounded-xs border border-(--c) px-1 text-[10px] text-tone'
const HEAD = 'pb-1.5 font-medium text-muted uppercase'

function TypeChip({ type }: { type: PokemonType }) {
  return (
    <span className={CHIP} style={cssVars({ '--c': TYPE_COLORS[type] })}>
      {type}
    </span>
  )
}

function Advantage({ type }: { type: PokemonType }) {
  const targets = strongAgainst(type)
  if (targets.length === 0) return <p className="text-muted">Não bate dobrado em nenhum tipo</p>
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="mr-0.5 text-good">Dobro contra</span>
      {targets.map((target) => (
        <TypeChip key={target} type={target} />
      ))}
    </div>
  )
}

/** Um golpe em duas linhas: os números em colunas e, embaixo, contra quem ele bate dobrado. */
function MoveRows({ move, level }: { move: Move; level: number }) {
  const locked = move.learnLevel > level

  return (
    <tbody className={`border-t border-line ${locked ? 'opacity-50' : ''}`}>
      <tr className="align-top">
        <th scope="row" className="pt-2 pr-1 text-left">
          <b className="block text-[13px]">{move.name}</b>
          <span className="font-medium text-muted">
            {CATEGORY_LABELS[move.category]}
            {locked && ` · nível ${move.learnLevel}`}
          </span>
        </th>
        <td className="pt-2 pr-1">
          <TypeChip type={move.type} />
        </td>
        <td className="pt-2 text-right text-[13px] font-extrabold">{move.power > 0 ? move.power : 'status'}</td>
        <td className="pt-2 pl-2 text-right whitespace-nowrap">{seconds(move.cooldownMs)}</td>
      </tr>
      <tr>
        <td colSpan={4} className="pt-1 pb-2">
          {move.power > 0 && <Advantage type={move.type} />}
        </td>
      </tr>
    </tbody>
  )
}

/** Golpes da espécie; os que o exemplar ainda não alcançou aparecem apagados. */
export function MoveList({ moves, level }: { moves: readonly Move[]; level: number }) {
  const sorted = [...moves].sort((a, b) => a.learnLevel - b.learnLevel || b.power - a.power)

  return (
    <details className="mt-3 border-t border-line pt-2">
      <summary className="cursor-pointer py-1 text-[15px] font-bold">Golpes ({moves.length})</summary>
      {moves.length === 0 ? (
        <p className="mt-2 text-[13px] text-muted">Nenhum golpe cadastrado.</p>
      ) : (
        <table className="mt-2 w-full border-collapse text-[11px]">
          <thead>
            <tr>
              <th className={`${HEAD} text-left`}>Golpe</th>
              <th className={`${HEAD} text-left`}>Tipo</th>
              <th className={`${HEAD} text-right`}>Força</th>
              <th className={`${HEAD} pl-2 text-right`}>Recarga</th>
            </tr>
          </thead>
          {sorted.map((move) => (
            <MoveRows key={move.name} move={move} level={level} />
          ))}
        </table>
      )}
    </details>
  )
}
