import type { CSSProperties, PointerEvent } from 'react'

/** Variáveis CSS com tipo, sem precisar de cast em cada componente. */
export const cssVars = (vars: Record<`--${string}`, string>): CSSProperties => vars

/** x e y vão de -0.5 a 0.5, a partir do centro do elemento; as camadas `depth-*` os leem. */
function setPointer(element: HTMLElement, x: number, y: number) {
  element.style.setProperty('--x', `${x}`)
  element.style.setProperty('--y', `${y}`)
  element.style.setProperty('--rx', `${-y * 10}deg`)
  element.style.setProperty('--ry', `${x * 14}deg`)
}

/** Acompanha o mouse sobre o elemento: move as camadas e, em quem usa --rx/--ry, inclina. */
export const pointerHandlers = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    setPointer(event.currentTarget, (event.clientX - left) / width - 0.5, (event.clientY - top) / height - 0.5)
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    // sem valores próprios, as camadas voltam a seguir o ponteiro da página
    for (const name of ['--x', '--y', '--rx', '--ry']) event.currentTarget.style.removeProperty(name)
  },
}
