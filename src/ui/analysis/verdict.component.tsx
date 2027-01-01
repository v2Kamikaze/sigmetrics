import type { Recommendation } from '@/engine/recommendation/recommendation'
import { pointerHandlers } from '@/ui/shared/dom.helpers'
import { Eyebrow } from '@/ui/shared/eyebrow.component'
import { Hint } from '@/ui/shared/hint.component'
import { Sprite } from '@/ui/shared/sprite.component'
import { HINTS } from './hints.constants'

export function Verdict({ recommendation, shiny }: { recommendation: Recommendation; shiny: boolean }) {
  const { title, best, winners, reasons, worthCollecting } = recommendation
  return (
    <section
      {...pointerHandlers}
      className="flex flex-wrap items-center gap-5 rounded-xs border-2 border-acc bg-panel p-5.5 shadow-block"
    >
      <div className="depth-near mx-auto flex flex-wrap justify-center">
        {winners.map(({ species }) => (
          <Sprite
            key={species.id}
            id={species.id}
            shiny={shiny}
            name={species.name}
            className={`sprite-volume ${winners.length > 2 ? 'size-24' : 'size-32'}`}
          />
        ))}
      </div>
      <div className="flex-[1_1_280px]">
        <Eyebrow>Melhor caminho (estimativa)</Eyebrow>
        <h2 className="my-1.5 text-[clamp(20px,2.6vw,26px)] leading-tight font-extrabold text-gold">{title}</h2>
        <p className="relative my-1">
          <Hint text={HINTS.score} className="underline decoration-dotted underline-offset-4">
            Nota de aproveitamento
          </Hint>
          : <b>{best.score}/100</b>
        </p>
        <ul className="my-2 list-disc pl-4.5 text-sm leading-[1.6] text-muted">
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        {worthCollecting && (
          <p className="my-1 text-gold">★ Raridade alta ou shiny: vale guardar mesmo que não vá para a batalha.</p>
        )}
      </div>
    </section>
  )
}
