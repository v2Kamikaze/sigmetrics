import { MODES, POKEMON_TYPES, ROLE_LABELS, ROLES, TYPE_LABELS } from '@/engine/pokemon/pokemon.constants'
import { SPECIES } from '@/engine/pokemon/pokemon.repository'
import type { Species, Variant } from '@/engine/pokemon/pokemon.types'
import { formatMultiplier } from '@/ui/shared/format.helpers'
import { Panel } from '@/ui/shared/panel.component'
import { Sprite } from '@/ui/shared/sprite.component'
import { useSpecimen } from '@/ui/specimen/specimen.context'
import { FIELD } from '@/ui/specimen/specimen.styles'
import { type Filters, filterSpecies, groupByMultiplier, REGIONS } from './tierlist.helpers'

/** em ordem alfabética do nome em português */
const TYPES_BY_NAME = [...POKEMON_TYPES].sort((a, b) => TYPE_LABELS[a].localeCompare(TYPE_LABELS[b], 'pt-BR'))
const TOGGLE = 'key px-3.5 py-1.5 aria-pressed:border-acc! aria-pressed:bg-selected! aria-pressed:font-extrabold'

type TierListProps = {
  filters: Filters
  onFilter: (filters: Filters) => void
  onChoose: (species: Species) => void
}

export function TierList({ filters, onFilter, onChoose }: TierListProps) {
  const { specimen, update } = useSpecimen()
  const filter = (changes: Partial<Filters>) => onFilter({ ...filters, ...changes })

  const variant: Variant = specimen.shiny ? 'shiny' : 'normal'
  const found = filterSpecies(SPECIES, filters)
  const groups = groupByMultiplier(found, variant, specimen.mode)

  return (
    <>
      <Panel title="Filtros">
        <div className="flex flex-wrap gap-2">
          {MODES.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              className={TOGGLE}
              aria-pressed={specimen.mode === id}
              onClick={() => update({ mode: id })}
            >
              {name}
            </button>
          ))}
          <button
            type="button"
            className={TOGGLE}
            aria-pressed={specimen.shiny}
            onClick={() => update({ shiny: !specimen.shiny })}
          >
            ✦ Shiny
          </button>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3">
          <input
            type="search"
            className={FIELD}
            aria-label="Buscar na tier list"
            placeholder="Nome ou número…"
            value={filters.query}
            onChange={(event) => filter({ query: event.target.value })}
          />
          <select
            className={FIELD}
            aria-label="Região"
            value={filters.region}
            onChange={(event) => filter({ region: REGIONS.find(({ id }) => id === event.target.value)?.id ?? 'all' })}
          >
            <option value="all">Todas as regiões</option>
            {REGIONS.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <select
            className={FIELD}
            aria-label="Tipo"
            value={filters.type}
            onChange={(event) => filter({ type: POKEMON_TYPES.find((type) => type === event.target.value) ?? 'all' })}
          >
            <option value="all">Todos os tipos</option>
            {TYPES_BY_NAME.map((type) => (
              <option key={type} value={type}>
                {TYPE_LABELS[type]}
              </option>
            ))}
          </select>
          <select
            className={FIELD}
            aria-label="Função"
            value={filters.role}
            onChange={(event) => filter({ role: ROLES.find((role) => role === event.target.value) ?? 'all' })}
          >
            <option value="all">Todas as funções</option>
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-muted">
          O multiplicador aumenta os atributos no combate escolhido, menos a velocidade. ×1,00 é sem bônus.
        </p>
        <p className="text-sm text-muted" aria-live="polite">
          {found.length} de {SPECIES.length} espécies
        </p>
      </Panel>
      {groups.map(({ multiplier, tiers, species }) => (
        <Panel
          key={multiplier}
          title={`Multiplicador ${formatMultiplier(multiplier)} · ${tiers.length > 3 ? 'várias tiers' : tiers.join(' / ')} · ${species.length}`}
        >
          <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2.5">
            {species.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onChoose(item)}
                className="key grid content-start justify-items-center gap-0.5 p-2 text-sm hover:border-acc"
              >
                <Sprite id={item.id} shiny={specimen.shiny} name="" className="size-16 sprite-volume" />
                <span>{item.name}</span>
                <small className="text-xs text-gold">{item.tiers[variant]}</small>
                {(['normal', 'shiny'] as const).map((kind) => (
                  <small key={kind} className={`text-xs ${kind === variant ? 'font-extrabold' : 'text-muted'}`}>
                    {kind === 'normal' ? 'Normal' : 'Shiny'} {formatMultiplier(item.scaling[kind][specimen.mode])}
                  </small>
                ))}
              </button>
            ))}
          </div>
        </Panel>
      ))}
      {found.length === 0 && <p className="text-center text-muted">Nenhuma espécie com esses filtros.</p>}
    </>
  )
}
