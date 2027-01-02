import { useState } from 'react'
import { getSpecies, SPECIES } from '@/engine/pokemon/pokemon.repository'
import type { Species } from '@/engine/pokemon/pokemon.types'
import { Sprite } from '@/ui/shared/sprite.component'
import { matchesQuery } from './species-search.helpers'
import { useSpecimen } from './specimen.context'

const SUGGESTIONS = ['eevee', 'scyther', 'tyrogue', 'dratini', 'larvitar', 'gastly'].map(getSpecies)
const MAX_RESULTS = 12

function searchSpecies(query: string): readonly Species[] {
  if (!query) return SUGGESTIONS
  return SPECIES.filter((species) => matchesQuery(species, query))
}

export function SpeciesPicker() {
  const { selection, select, specimen } = useSpecimen()
  const [query, setQuery] = useState('')
  const matches = searchSpecies(query)
  const options = matches.slice(0, MAX_RESULTS)

  const choose = (species: Species) => {
    select(species)
    setQuery('')
  }
  const chooseFirst = () => options.slice(0, 1).forEach(choose)

  return (
    <div className="grid gap-3">
      <input
        type="search"
        className="w-full min-w-0 rounded-xs border border-line bg-field px-3 py-2.5"
        aria-label="Buscar espécie"
        placeholder={
          selection.status === 'selected' ? `Trocar ${selection.species.name}…` : 'Nome ou número do Pokémon…'
        }
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => event.key === 'Enter' && chooseFirst()}
      />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-2.5">
        {options.map((species) => (
          <button
            key={species.slug}
            type="button"
            onClick={() => choose(species)}
            className={`key grid justify-items-center gap-1 p-2.5 text-[15px] hover:border-acc ${
              selection.status === 'selected' && selection.species === species ? 'border-acc! bg-selected!' : ''
            }`}
          >
            <Sprite id={species.id} shiny={specimen.shiny} name="" className="size-16 sprite-volume" />
            <span>{species.name}</span>
          </button>
        ))}
        {options.length === 0 && <p>Nenhuma espécie com esse nome.</p>}
      </div>
      {matches.length > options.length && (
        <p className="text-sm text-muted">
          Mostrando {options.length} de {matches.length}. Continue digitando para achar as outras.
        </p>
      )}
    </div>
  )
}
