import { useSyncExternalStore } from 'react'

export const VIEWS = [
  { id: 'avaliar', name: 'Avaliar' },
  { id: 'tiers', name: 'Tier list' },
] as const

export type View = (typeof VIEWS)[number]['id']

function subscribe(onChange: () => void) {
  // voltar entre endereços que diferem também no ?... dispara popstate, mas não hashchange
  const events = ['hashchange', 'popstate'] as const
  for (const name of events) window.addEventListener(name, onChange)
  return () => {
    for (const name of events) window.removeEventListener(name, onChange)
  }
}

const currentView = (): View => (window.location.hash === '#tiers' ? 'tiers' : 'avaliar')

/** A tela fica no # da URL, para o botão de voltar do navegador funcionar. */
export const useView = () => useSyncExternalStore(subscribe, currentView)
