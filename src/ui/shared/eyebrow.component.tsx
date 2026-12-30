import type { ReactNode } from 'react'

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm tracking-[.14em] text-acc uppercase">{children}</p>
}
