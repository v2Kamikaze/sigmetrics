import { AnalysisResults } from './analysis/analysis-results.component'
import { Panel } from './shared/panel.component'
import { useParallax } from './shared/parallax.hook'
import { SpeciesPicker } from './specimen/species-picker.component'
import { SpecimenProvider, useSpecimen } from './specimen/specimen.context'
import { SpecimenForm } from './specimen/specimen-form.component'
import { ThemeToggle } from './theme/theme-toggle.component'
import { Tutorial } from './tutorial/tutorial.component'

function Page() {
  const { selection, specimen } = useSpecimen()
  useParallax()
  return (
    <main className="mx-auto grid max-w-300 grid-cols-[minmax(0,1fr)] gap-5 p-4">
      <nav className="-mx-4 -mt-1.5 flex items-center justify-between gap-3 rounded-xs border-2 border-line bg-panel px-3 py-3.5 shadow-block sm:px-5.5">
        <strong className="text-base font-extrabold whitespace-nowrap text-gold sm:text-lg">★ SIGMETRICS ★</strong>
        <span className="flex items-center gap-2 whitespace-nowrap sm:gap-3">
          <span className="text-sm text-muted">v{__APP_VERSION__}</span>
          <Tutorial />
          <ThemeToggle />
        </span>
      </nav>
      <header>
        <h1 className="my-2 text-[clamp(24px,3.6vw,38px)] leading-[1.2] font-extrabold uppercase [text-shadow:2px_2px_0_var(--color-side),4px_4px_0_var(--color-side)]">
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
