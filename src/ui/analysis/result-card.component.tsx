import type { Evaluation } from '@/engine/evaluation.helpers'
import { ROLE_LABELS, STAT_LABELS, STATS, TYPE_LABELS } from '@/engine/pokemon/pokemon.constants'
import type { Specimen, Stat } from '@/engine/pokemon/pokemon.types'
import { TYPE_COLORS } from '@/ui/shared/colors.constants'
import { cssVars, pointerHandlers } from '@/ui/shared/dom.helpers'
import { Eyebrow } from '@/ui/shared/eyebrow.component'
import { formatMultiplier } from '@/ui/shared/format.helpers'
import { GlassWindow } from '@/ui/shared/glass-window.component'
import { Hint } from '@/ui/shared/hint.component'
import { Sprite } from '@/ui/shared/sprite.component'
import { barValue } from './bars.helpers'
import { Defenses } from './defenses.component'
import { HINTS } from './hints.constants'
import { MoveList } from './move-list.component'

const names = (stats: readonly Stat[]) => stats.map((stat) => STAT_LABELS[stat]).join(', ')

const BOX = 'rounded-xs bg-well px-0.5 py-2'
const BIG = 'block text-xl font-extrabold'
const SMALL = 'text-xs text-muted uppercase underline decoration-dotted underline-offset-4'

type ResultCardProps = {
  result: Evaluation
  current: boolean
  specimen: Specimen
  maxStat: number
}

export function ResultCard({ result, current, specimen, maxStat }: ResultCardProps) {
  const { species, stats, power, genetics, ivFit, natureFit, tier, strengths, weaknesses } = result
  const { shiny, mode, level } = specimen
  const numbers = [
    { label: 'POWER', value: power.toLocaleString('pt-BR'), hint: HINTS.power },
    { label: 'genética', value: genetics === 'sem cálculo' ? '—' : `${genetics}%`, hint: HINTS.genetics },
    { label: 'encaixe IV', value: `${ivFit}%`, hint: HINTS.ivFit },
  ]

  return (
    <article
      className="rounded-xs border-2 border-t-4 border-line border-t-(--c) bg-panel p-4 shadow-block"
      style={cssVars({ '--c': TYPE_COLORS[species.types[0]] })}
      {...pointerHandlers}
    >
      <header className="relative flex flex-wrap items-center justify-between gap-y-1">
        <Eyebrow>{current ? 'forma atual' : 'evolução'}</Eyebrow>
        <span className="order-last w-full text-right text-[13px] text-muted">
          {'Multiplicador: '}
          <span className={shiny ? '' : 'font-extrabold text-ink'}>
            normal {formatMultiplier(species.scaling.normal[mode])}
          </span>
          {' · '}
          <span className={shiny ? 'font-extrabold text-ink' : ''}>
            shiny {formatMultiplier(species.scaling.shiny[mode])}
          </span>
        </span>
        <Hint
          text={HINTS.tier}
          className="rounded-xs border-2 border-gold px-2.5 py-0.5 text-sm font-extrabold text-gold"
        >
          {tier}
        </Hint>
      </header>
      <GlassWindow>
        <Sprite id={species.id} shiny={shiny} name={species.name} className="mx-auto size-32 sprite-volume" />
      </GlassWindow>
      <h2 className="my-1.5 text-center text-lg font-bold">{species.name}</h2>
      <p className="mt-1.5 mb-3 flex flex-wrap justify-center gap-1.5 text-[13px]">
        {species.types.map((type) => (
          <span
            key={type}
            style={cssVars({ '--c': TYPE_COLORS[type] })}
            className="rounded-xs border border-(--c) px-2 py-0.5 text-tone"
          >
            {TYPE_LABELS[type]}
          </span>
        ))}
        <em className="p-0.5 text-muted not-italic">{ROLE_LABELS[species.role]}</em>
      </p>
      <div className="relative grid grid-cols-[repeat(3,minmax(max-content,1fr))] gap-1.5 text-center">
        {numbers.map(({ label, value, hint }) => (
          <Hint key={label} text={hint} className={BOX}>
            <b className={BIG}>{value}</b>
            <small className={SMALL}>{label}</small>
          </Hint>
        ))}
      </div>
      <p className="mt-3 text-right text-[11px] text-muted uppercase">base · final</p>
      <ul className="mt-1 mb-3.5 grid gap-1.5">
        {STATS.map((stat) => (
          <li key={stat} className="grid grid-cols-[62px_1fr_28px_52px] items-center gap-2 text-[13px]">
            <span>{STAT_LABELS[stat]}</span>
            <i className="block h-1.5 overflow-hidden rounded-xs bg-track">
              <i
                className="block h-full bg-(--c) transition-[width]"
                style={{ width: `${(barValue(stats, stat) / maxStat) * 100}%` }}
              />
            </i>
            <span className="text-right text-muted">{species.base[stat]}</span>
            <b className="text-right">{stats[stat].toLocaleString('pt-BR')}</b>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-[15px]">
        Natureza: <b>{natureFit === 'neutra' ? 'quase neutra' : natureFit}</b>
      </p>
      {strengths.length > 0 && <p className="mt-1.5 text-[15px] text-good">▲ IV alto em {names(strengths)}</p>}
      {weaknesses.length > 0 && <p className="mt-1.5 text-[15px] text-bad">▼ IV baixo em {names(weaknesses)}</p>}
      <Defenses types={species.types} />
      <MoveList moves={species.moves} level={level} />
    </article>
  )
}
