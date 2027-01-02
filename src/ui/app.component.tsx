import { useState } from 'react'
import type { Species } from '@/engine/pokemon/pokemon.types'
import { AnalysisResults } from './analysis/analysis-results.component'
import { useView, VIEWS } from './navigation/view.hook'
import { Logo } from './shared/logo.component'
import { Panel } from './shared/panel.component'
import { SpeciesPicker } from './specimen/species-picker.component'
import { SpecimenProvider, useSpecimen } from './specimen/specimen.context'
import { SpecimenForm } from './specimen/specimen-form.component'
import { ThemeToggle } from './theme/theme-toggle.component'
import { TierList } from './tierlist/tierlist.component'
import { NO_FILTERS } from './tierlist/tierlist.helpers'
import { Tutorial } from './tutorial/tutorial.component'

function Page() {
  const { selection, specimen, select } = useSpecimen()
  const view = useView()
  // aqui em cima para os filtros continuarem depois de abrir um Pokémon e voltar
  const [filters, setFilters] = useState(NO_FILTERS)
  const evaluateSpecies = (species: Species) => {
    select(species)
    window.location.hash = 'avaliar'
    window.scrollTo(0, 0)
  }
  return (
    <main className="mx-auto grid max-w-300 grid-cols-[minmax(0,1fr)] gap-5 p-4">
      <nav className="-mx-4 -mt-1.5 flex items-center justify-between gap-3 rounded-xs border-2 border-line bg-panel px-3 py-3.5 shadow-block sm:px-5.5">
        <span className="grid min-w-0 gap-0.5">
          <Logo />
          <span className="text-xs text-muted sm:hidden">v{__APP_VERSION__}</span>
        </span>
        <span className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
          <span className="hidden text-sm text-muted sm:inline">v{__APP_VERSION__}</span>
          <Tutorial />
          <ThemeToggle />
        </span>
      </nav>
      <div className="flex gap-2">
        {VIEWS.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={view === id ? 'page' : undefined}
            className="key px-4 py-2 aria-[current=page]:border-acc! aria-[current=page]:bg-selected! aria-[current=page]:font-extrabold"
          >
            {name}
          </a>
        ))}
      </div>
      {view === 'tiers' ? (
        <TierList filters={filters} onFilter={setFilters} onChoose={evaluateSpecies} />
      ) : (
        <>
          <header>
            <h1 className="my-2 text-[clamp(24px,3.6vw,38px)] leading-[1.2] font-extrabold uppercase text-shadow-[2px_2px_0_var(--color-side),4px_4px_0_var(--color-side)]">
              Qual o melhor destino do seu <em className="text-gold not-italic">Pokémon</em>?
            </h1>
            <p className="text-muted">
              Compare a forma atual com cada evolução: atributos, POWER, genética e encaixe dos IVs.
            </p>
          </header>
          <Panel title="1 · Espécie">
            <SpeciesPicker />
          </Panel>
          <Panel title="2 · Exemplar">
            <SpecimenForm />
          </Panel>
          {selection.status === 'selected' ? (
            <AnalysisResults species={selection.species} specimen={specimen} />
          ) : (
            <p className="rounded-xs border border-dashed border-line p-7.5 text-center text-muted">
              Escolha uma espécie para ver a avaliação.
            </p>
          )}
        </>
      )}
    </main>
  )
}

export function App() {
  return (
    <SpecimenProvider>
      <Page />
    </SpecimenProvider>
  )
}
