import { strongAgainst } from '@/engine/pokemon/advantage.repository'
import { TYPE_LABELS } from '@/engine/pokemon/pokemon.constants'
import type { Move, PokemonType } from '@/engine/pokemon/pokemon.types'
import { TYPE_COLORS } from '@/ui/shared/colors.constants'
import { cssVars } from '@/ui/shared/dom.helpers'
import { Hint } from '@/ui/shared/hint.component'

const CATEGORIES: Record<Move['category'], { label: string; hint: string }> = {
  PHYSICAL: { label: 'físico', hint: 'Golpe físico: usa o ATQ de quem ataca contra a DEF do alvo.' },
  SPECIAL: { label: 'especial', hint: 'Golpe especial: usa o ATQ.ESP de quem ataca contra a DEF.ESP do alvo.' },
}

const COLUMNS = [
  { title: 'Tipo', align: 'text-left', bubble: 'right', hint: 'O tipo decide contra quem o golpe tem vantagem.' },
  {
    title: 'Força',
    align: 'text-right',
    bubble: 'right',
    hint: 'Quanto maior, mais forte o golpe. Golpe de status não tem força.',
  },
  { title: 'Recarga', align: 'pl-2 text-right', bubble: 'right', hint: 'Espera até poder usar o golpe de novo.' },
] as const

const UNDERLINE = 'underline decoration-dotted underline-offset-4'

const seconds = (milliseconds: number) => `${(milliseconds / 1000).toLocaleString('pt-BR')} s`

const CHIP = 'rounded-xs border border-(--c) px-1 text-[10px] text-tone'
const HEAD = 'pb-1.5 font-medium text-muted uppercase'

type TypeChipProps = {
  type: PokemonType
}

function TypeChip({ type }: TypeChipProps) {
  return (
    <span className={CHIP} style={cssVars({ '--c': TYPE_COLORS[type] })}>
      {TYPE_LABELS[type]}
    </span>
  )
}

type AdvantageProps = {
  type: PokemonType
}

function Advantage({ type }: AdvantageProps) {
  const targets = strongAgainst(type)
  if (targets.length === 0) return <p className="text-muted">Não tem vantagem contra nenhum tipo</p>
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="mr-0.5 text-good">Vantagem contra</span>
      {targets.map((target) => (
        <TypeChip key={target} type={target} />
      ))}
    </div>
  )
}

type MoveRowsProps = {
  move: Move
  level: number
}

/** Um golpe em duas linhas: os números em colunas e, embaixo, contra quem ele tem vantagem. */
function MoveRows({ move, level }: MoveRowsProps) {
  const locked = move.learnLevel > level

  return (
    <tbody className={`border-t border-line ${locked ? 'opacity-50' : ''}`}>
      <tr className="align-top">
        <th scope="row" className="pt-2 pr-1 text-left">
          <b className="block text-[13px]">{move.name}</b>
          <span className="relative block font-medium text-muted">
            <Hint text={CATEGORIES[move.category].hint} className={UNDERLINE} bubble="left">
              {CATEGORIES[move.category].label}
            </Hint>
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

type MoveListProps = {
  moves: readonly Move[]
  level: number
}

/** Golpes da espécie; os que o exemplar ainda não alcançou aparecem apagados. */
export function MoveList({ moves, level }: MoveListProps) {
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
              {COLUMNS.map(({ title, align, bubble, hint }) => (
                <th key={title} className={`${HEAD} ${align}`}>
                  <span className="relative block">
                    <Hint text={hint} className={`uppercase ${UNDERLINE}`} bubble={bubble}>
                      {title}
                    </Hint>
                  </span>
                </th>
              ))}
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
