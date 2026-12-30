import type { ReactNode } from 'react'

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0 overflow-hidden rounded-xs border-2 border-line bg-panel shadow-block">
      <h3 className="border-b-2 border-line bg-head px-3.5 py-3 text-base font-bold">{title}</h3>
      <div className="grid gap-3.5 p-4.5">{children}</div>
    </section>
  )
}
