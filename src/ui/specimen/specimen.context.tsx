import { createContext, type ReactNode, useContext, useState } from 'react'
import { LIMITS } from '../../engine/pokemon/pokemon.constants'
import type { Species, Specimen, Stat } from '../../engine/pokemon/pokemon.types'
import { clamp, INITIAL_SPECIMEN } from './specimen.helpers'

export type Selection = { status: 'empty' } | { status: 'selected'; species: Species }

function useSpecimenState() {
  const [selection, setSelection] = useState<Selection>({ status: 'empty' })
  const [specimen, setSpecimen] = useState(INITIAL_SPECIMEN)
  const update = (changes: Partial<Specimen>) => setSpecimen((previous) => ({ ...previous, ...changes }))

  return {
    selection,
    specimen,
    update,
    select: (species: Species) => setSelection({ status: 'selected', species }),
    setLevel: (level: number) => update({ level: clamp(level, LIMITS.level) }),
    setIv: (stat: Stat, iv: number) =>
      setSpecimen((previous) => ({ ...previous, ivs: { ...previous.ivs, [stat]: clamp(iv, LIMITS.iv) } })),
  }
}

type SpecimenState = ReturnType<typeof useSpecimenState>

const SpecimenContext = createContext<SpecimenState | 'missing'>('missing')

export function SpecimenProvider({ children }: { children: ReactNode }) {
  return <SpecimenContext.Provider value={useSpecimenState()}>{children}</SpecimenContext.Provider>
}

export function useSpecimen() {
  const state = useContext(SpecimenContext)
  if (state === 'missing') throw new Error('Falta o SpecimenProvider')
  return state
}
