import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { LIMITS } from '@/engine/pokemon/pokemon.constants'
import type { Species, Specimen, Stat } from '@/engine/pokemon/pokemon.types'
import { clamp } from './specimen.helpers'
import type { Selection } from './specimen.types'
import { fromSearch, toSearch } from './specimen-url.helpers'

function useSpecimenState() {
  const [initial] = useState(() => fromSearch(window.location.search))
  const [selection, setSelection] = useState<Selection>(initial.selection)
  const [specimen, setSpecimen] = useState(initial.specimen)
  const update = (changes: Partial<Specimen>) => setSpecimen((previous) => ({ ...previous, ...changes }))

  useEffect(() => {
    const address = toSearch(selection, specimen) || window.location.pathname
    history.replaceState(null, '', address + window.location.hash)
  }, [selection, specimen])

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

type SpecimenProviderProps = {
  children: ReactNode
}

export function SpecimenProvider({ children }: SpecimenProviderProps) {
  return <SpecimenContext.Provider value={useSpecimenState()}>{children}</SpecimenContext.Provider>
}

export function useSpecimen() {
  const state = useContext(SpecimenContext)
  if (state === 'missing') throw new Error('Falta o SpecimenProvider')
  return state
}
