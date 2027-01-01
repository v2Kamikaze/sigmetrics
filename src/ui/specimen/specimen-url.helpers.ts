import { LIMITS, MODES, RARITIES, STATS } from '@/engine/pokemon/pokemon.constants'
import { isNature, mapStats } from '@/engine/pokemon/pokemon.helpers'
import { SPECIES } from '@/engine/pokemon/pokemon.repository'
import type { Specimen } from '@/engine/pokemon/pokemon.types'
import { clamp, INITIAL_SPECIMEN } from './specimen.helpers'
import type { Selection } from './specimen.types'

/** O exemplar vai na URL, para sobreviver ao recarregar e poder ser enviado a alguém. */
export function toSearch(selection: Selection, { level, rarity, nature, shiny, mode, ivs }: Specimen): string {
  if (selection.status === 'empty') return ''
  const params = new URLSearchParams({
    p: selection.species.slug,
    nv: String(level),
    r: String(rarity),
    nat: nature,
    iv: STATS.map((stat) => ivs[stat]).join('.'),
  })
  if (shiny) params.set('shiny', '1')
  if (mode !== INITIAL_SPECIMEN.mode) params.set('modo', mode)
  return `?${params}`
}

/** Valores ausentes ou inválidos caem no padrão: o link pode ter sido editado à mão. */
export function fromSearch(search: string): { selection: Selection; specimen: Specimen } {
  const params = new URLSearchParams(search)
  const species = SPECIES.find(({ slug }) => slug === params.get('p'))
  const nature = params.get('nat') ?? ''
  const ivs = (params.get('iv') ?? '').split('.')
  const number = (text: string | null | undefined, fallback: number) =>
    text && Number.isFinite(Number(text)) ? Number(text) : fallback

  return {
    selection: species ? { status: 'selected', species } : { status: 'empty' },
    specimen: {
      level: clamp(number(params.get('nv'), INITIAL_SPECIMEN.level), LIMITS.level),
      rarity: RARITIES.find(({ mult }) => String(mult) === params.get('r'))?.mult ?? INITIAL_SPECIMEN.rarity,
      nature: isNature(nature) ? nature : INITIAL_SPECIMEN.nature,
      shiny: params.get('shiny') === '1',
      mode: MODES.find(({ id }) => id === params.get('modo'))?.id ?? INITIAL_SPECIMEN.mode,
      ivs: mapStats((stat) => clamp(number(ivs[STATS.indexOf(stat)], INITIAL_SPECIMEN.ivs[stat]), LIMITS.iv)),
    },
  }
}
