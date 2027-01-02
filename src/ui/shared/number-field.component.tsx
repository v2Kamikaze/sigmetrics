import { useState } from 'react'
import type { Limit } from '@/engine/pokemon/pokemon.types'

type NumberFieldProps = {
  value: number
  limit: Limit
  onCommit: (value: number) => void
  className: string
  label?: string
  id?: string
}

/** Número que pode ser apagado e redigitado: o limite só é imposto ao sair do campo. */
export function NumberField({ value, limit, onCommit, className, label, id }: NumberFieldProps) {
  const [draft, setDraft] = useState<string>()

  const type = (text: string) => {
    setDraft(text)
    const typed = Number(text)
    if (text !== '' && typed >= limit.min && typed <= limit.max) onCommit(typed)
  }
  const leave = () => {
    if (draft) onCommit(Number(draft))
    setDraft(undefined)
  }

  return (
    <input
      type="number"
      id={id}
      className={className}
      {...limit}
      value={draft ?? value}
      aria-label={label}
      onChange={(event) => type(event.target.value)}
      onBlur={leave}
    />
  )
}
