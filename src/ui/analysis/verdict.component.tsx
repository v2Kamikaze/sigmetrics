import type { QualityLabel } from '@/engine/recommendation/quality.helpers'
import type { Recommendation } from '@/engine/recommendation/recommendation'
import { Eyebrow } from '@/ui/shared/eyebrow.component'
import { Hint } from '@/ui/shared/hint.component'
import { Sprite } from '@/ui/shared/sprite.component'
import { CopyLink } from './copy-link.component'
import { HINTS } from './hints.constants'

const QUALITY_COLORS: Record<QualityLabel, string> = {
  Ótimo: 'border-good text-good',
  Bom: 'border-acc text-acc',
  Mediano: 'border-gold text-gold',
  Ruim: 'border-bad text-bad',
}

type VerdictProps = {
  recommendation: Recommendation
  shiny: boolean
}

export function Verdict({ recommendation, shiny }: VerdictProps) {
  const { title, evolves, best, winners, reasons, worthCollecting, quality } = recommendation
  return (
    <section className="flex flex-wrap items-center gap-5 rounded-xs border-2 border-acc bg-panel p-5.5 shadow-block">
      <div className="mx-auto flex flex-wrap justify-center">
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
        <Eyebrow>{evolves ? 'Melhor caminho' : 'Avaliação'} (estimativa)</Eyebrow>
        <h2 className="my-1.5 text-[clamp(20px,2.6vw,26px)] leading-tight font-extrabold text-gold">{title}</h2>
        <p className="my-2 flex flex-wrap items-center gap-2.5">
          <strong
            className={`rounded-xs border-2 px-3 py-1 text-lg font-extrabold uppercase ${QUALITY_COLORS[quality.label]}`}
          >
            {quality.label}
          </strong>
          <span className="text-sm text-muted">{quality.detail}</span>
        </p>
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
        <CopyLink />
      </div>
    </section>
  )
}
