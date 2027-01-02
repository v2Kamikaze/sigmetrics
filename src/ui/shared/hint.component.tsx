import { type ReactNode, useState } from 'react'

type HintProps = {
  text: string
  className: string
  children: ReactNode
  /** onde o balão fica; por padrão, a largura do ancestral */
  bubble?: keyof typeof BUBBLE
}

const BUBBLE = { stretch: 'inset-x-0', left: 'left-0 w-52', right: 'right-0 w-52' }

/**
 * Explica o que está dentro: abre ao passar o mouse, tocar ou focar pelo teclado.
 * O balão ocupa a largura do ancestral `relative` mais próximo, para não sair da carta.
 */
export function Hint({ text, className, children, bubble = 'stretch' }: HintProps) {
  const [open, setOpen] = useState(false)

  return (
    <button
      type="button"
      className={`cursor-help! ${className}`}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onClick={(event) => {
        // no Safari o toque não dá foco sozinho, e sem foco não há como fechar tocando fora
        event.currentTarget.focus()
        setOpen(true)
      }}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={`${BUBBLE[bubble]} absolute bottom-full z-10 mb-2 rounded-xs border border-acc bg-head p-2.5 text-left text-[13px] leading-normal font-medium text-ink normal-case tracking-normal shadow-lg`}
        >
          {text}
        </span>
      )}
    </button>
  )
}
