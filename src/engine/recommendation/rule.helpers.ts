import type { RecommendationContext } from './recommendation.context'

/** Recebe o contexto e devolve um resultado, ou nada (lista vazia). */
export type Rule<T> = (context: RecommendationContext) => readonly T[]

/** Produz o resultado só quando a condição vale. */
export const when =
  <T>(applies: (context: RecommendationContext) => boolean, produce: (context: RecommendationContext) => T): Rule<T> =>
  (context) =>
    applies(context) ? [produce(context)] : []

/** Junta o resultado de todas as regras. */
export const all =
  <T>(...rules: Rule<T>[]): Rule<T> =>
  (context) =>
    rules.flatMap((rule) => rule(context))

/** Fica com a primeira regra que produzir algo. */
export const firstOf =
  <T>(...rules: Rule<T>[]): Rule<T> =>
  (context) => {
    for (const rule of rules) {
      const found = rule(context)
      if (found.length > 0) return found
    }
    return []
  }
