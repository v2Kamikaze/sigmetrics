import type { CSSProperties, PointerEvent } from 'react'

/** Variáveis CSS com tipo, sem precisar de cast em cada componente. */
export const cssVars = (vars: Record<`--${string}`, string>): CSSProperties => vars

/** x e y vão de -0.5 a 0.5, a partir do centro: inclinam a carta e deslocam o que está atrás do vidro. */
function setPointer(element: HTMLElement, x: number, y: number) {
  element.style.setProperty('--rx', `${-y * 10}deg`)
  element.style.setProperty('--ry', `${x * 14}deg`)
  element.style.setProperty('--x', `${x}`)
  element.style.setProperty('--y', `${y}`)
}

/** Inclina o elemento em 3D acompanhando o mouse. */
export const tiltHandlers = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    setPointer(event.currentTarget, (event.clientX - left) / width - 0.5, (event.clientY - top) / height - 0.5)
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    setPointer(event.currentTarget, 0, 0)
  },
}
