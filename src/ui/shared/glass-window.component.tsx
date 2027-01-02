import type { ReactNode } from 'react'

type GlassWindowProps = {
  children: ReactNode
}

/** Janela de vidro na carta: o conteúdo fica num plano mais fundo e se desloca diferente dela. */
export function GlassWindow({ children }: GlassWindowProps) {
  return (
    <div className="relative isolate my-2 overflow-hidden window-frame rounded-lg py-3">
      <div className="window-light depth-far absolute -inset-12 -z-10" />
      <div className="depth-near">
        <div className="depth-scroll">{children}</div>
      </div>
      <div className="window-glass pointer-events-none absolute inset-0" />
    </div>
  )
}
