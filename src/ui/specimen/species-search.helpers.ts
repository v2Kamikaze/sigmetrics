import type { Species } from '@/engine/pokemon/pokemon.types'

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

/** Por nome ou pelo número da Pokédex ("25" ou "#025"). */
export function matchesQuery({ id, name }: Species, query: string): boolean {
  const number = query.trim().replace(/^#/, '')
  if (/^\d+$/.test(number)) return id === Number(number)
  return normalize(name).includes(normalize(query))
}
