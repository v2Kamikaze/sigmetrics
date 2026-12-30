import type { Evaluation } from '../../engine/evaluation.helpers'
import { ROLE_LABELS, STAT_LABELS, STATS } from '../../engine/pokemon/pokemon.constants'
import type { Stat } from '../../engine/pokemon/pokemon.types'
import { TYPE_COLORS } from '../shared/colors.constants'
import { cssVars, tiltHandlers } from '../shared/dom.helpers'
import { Eyebrow } from '../shared/eyebrow.component'
import { Sprite } from '../shared/sprite.component'

const names = (stats: readonly Stat[]) => stats.map((stat) => STAT_LABELS[stat]).join(', ')

const BOX = 'rounded-xs bg-black/30 px-0.5 py-2'
const BIG = 'block text-xl font-extrabold'
const SMALL = 'text-xs text-muted uppercase'

interface Props {
  result: Evaluation
  current: boolean
  shiny: boolean
  maxStat: number
}

export function ResultCard({ result, current, shiny, maxStat }: Props) {
  const { species, stats, power, genetics, ivFit, natureFit, tier, strengths, weaknesses } = result

  return (
    <article
      className="rounded-xs border-2 border-t-4 border-line border-t-(--c) bg-panel p-4 shadow-block transition-transform duration-100 transform-3d [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:![transform:none]"
      style={cssVars({ '--c': TYPE_COLORS[species.types[0]] })}
      {...tiltHandlers}
    >
      <header className="flex items-center justify-between">
        <Eyebrow>{current ? 'forma atual' : 'evolução'}</Eyebrow>
        <span className="rounded-xs border border-line px-2.5 py-0.5 text-[13px]">{tier}</span>
      </header>
      <div className="relative grid h-42.5 translate-z-12.5 place-items-center after:absolute after:bottom-1.5 after:h-4.5 after:w-3/5 after:rounded-[50%] after:bg-[radial-gradient(color-mix(in_srgb,var(--c)_55%,transparent),transparent_70%)]">
        <Sprite
          id={species.id}
          shiny={shiny}
          name={species.name}
          className="relative z-1 w-auto max-w-full animate-float drop-shadow-[0_14px_14px_#000a] motion-reduce:animate-none h-30"
        />
      </div>
      <h2 className="my-1.5 text-center text-lg font-bold">{species.name}</h2>
      <p className="mt-1.5 mb-3 flex flex-wrap justify-center gap-1.5 text-[13px]">
        {species.types.map((type) => (
          <span
            key={type}
            style={cssVars({ '--t': TYPE_COLORS[type] })}
            className="rounded-xs border border-(--t) px-2 py-0.5 text-(--t)"
          >
            {type}
          </span>
        ))}
        <em className="p-0.5 text-muted not-italic">{ROLE_LABELS[species.role]}</em>
      </p>
      <div className="grid grid-cols-[repeat(3,minmax(max-content,1fr))] gap-1.5 text-center">
        <div className={BOX}>
          <b className={BIG}>{power.toLocaleString('pt-BR')}</b>
          <small className={SMALL}>POWER</small>
        </div>
        <div className={BOX}>
          <b className={BIG}>{genetics}%</b>
          <small className={SMALL}>genética</small>
        </div>
        <div className={BOX}>
          <b className={BIG}>{ivFit}%</b>
          <small className={SMALL}>encaixe IV*</small>
        </div>
      </div>
      <ul className="my-3.5 grid gap-1.5">
        {STATS.map((stat) => (
          <li key={stat} className="grid grid-cols-[62px_1fr_44px] items-center gap-2 text-[13px]">
            <span>{STAT_LABELS[stat]}</span>
            <i className="block h-1.5 overflow-hidden rounded-xs bg-white/7">
              <i
                className="block h-full bg-(--c) transition-[width]"
                style={{ width: `${(stats[stat] / maxStat) * 100}%` }}
              />
            </i>
            <b className="text-right">{stats[stat]}</b>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-[15px]">
        Natureza*: <b>{natureFit === 'neutra' ? 'quase neutra' : natureFit}</b>
      </p>
      {strengths.length > 0 && <p className="mt-1.5 text-[15px] text-good">▲ IV alto em {names(strengths)}</p>}
      {weaknesses.length > 0 && <p className="mt-1.5 text-[15px] text-bad">▼ IV baixo em {names(weaknesses)}</p>}
    </article>
  )
}
