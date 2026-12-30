import type { CSSProperties, PointerEvent } from 'react'

/** Variáveis CSS com tipo, sem precisar de cast em cada componente. */
export const cssVars = (vars: Record<`--${string}`, string>): CSSProperties => vars

function setAngles(element: HTMLElement, x: number, y: number) {
  element.style.setProperty('--rx', `${x}deg`)
  element.style.setProperty('--ry', `${y}deg`)
}

/** Inclina o elemento em 3D acompanhando o mouse. */
export const tiltHandlers = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    setAngles(
      event.currentTarget,
      (0.5 - (event.clientY - top) / height) * 10,
      ((event.clientX - left) / width - 0.5) * 14,
    )
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    setAngles(event.currentTarget, 0, 0)
  },
}
