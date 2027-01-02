import type { ReactNode } from 'react'

type EyebrowProps = {
  children: ReactNode
}

export function Eyebrow({ children }: EyebrowProps) {
  return <p className="text-sm tracking-[.14em] text-acc uppercase">{children}</p>
}
