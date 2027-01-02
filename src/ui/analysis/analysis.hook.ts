import { useMemo } from 'react'
import * as Calc from '@/engine/calc'
import { getLine } from '@/engine/pokemon/pokemon.repository'
import type { Species, Specimen } from '@/engine/pokemon/pokemon.types'
import { recommend } from '@/engine/recommendation/recommendation'

export function useAnalysis(species: Species, specimen: Specimen) {
  return useMemo(() => {
    const [first, ...rest] = getLine(species)
    const current = Calc.evaluate(first, specimen)
    const evolutions = rest.map((form) => Calc.evaluate(form, specimen))
    return {
      results: [current, ...evolutions],
      recommendation: recommend([current, ...evolutions], specimen),
    }
  }, [species, specimen])
}
