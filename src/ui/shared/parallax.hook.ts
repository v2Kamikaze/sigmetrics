import { useEffect } from 'react'

/** período vertical da grade de fundo e dos pontos, para o deslocamento se repetir sem emenda */
const GRID_PERIOD = 40.249
const DOTS_PERIOD = 120

/** Publica no :root a posição do mouse e a rolagem, para o fundo se mover em planos diferentes. */
export function useParallax() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { style } = document.documentElement

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      style.setProperty('--px', `${event.clientX / window.innerWidth - 0.5}`)
      style.setProperty('--py', `${event.clientY / window.innerHeight - 0.5}`)
    }
    const onScroll = () => {
      style.setProperty('--drift', `${(window.scrollY * 0.2) % GRID_PERIOD}`)
      style.setProperty('--dots', `${(window.scrollY * 0.45) % DOTS_PERIOD}`)
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
}
