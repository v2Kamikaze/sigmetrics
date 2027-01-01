import { NATURES, STAT_LABELS } from '@/engine/pokemon/pokemon.constants'
import { isNeutral, mapStats } from '@/engine/pokemon/pokemon.helpers'
import type { Limit, Nature, Specimen } from '@/engine/pokemon/pokemon.types'

export const INITIAL_SPECIMEN: Specimen = {
  ivs: mapStats(() => 15),
  level: 50,
  rarity: 1,
  nature: 'hardy',
  shiny: false,
  mode: 'pve',
}

export const clamp = (value: number, { min, max }: Limit) => Math.max(min, Math.min(max, Math.trunc(value) || min))

export function natureLabel(nature: Nature) {
  if (isNeutral(nature)) return `${nature} (neutra)`
  const { up, down } = NATURES[nature]
  return `${nature} (+${STAT_LABELS[up]} −${STAT_LABELS[down]})`
}
