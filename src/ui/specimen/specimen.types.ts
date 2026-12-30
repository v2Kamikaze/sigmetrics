import type { Species } from '@/engine/pokemon/pokemon.types'

export type Selection = { status: 'empty' } | { status: 'selected'; species: Species }
