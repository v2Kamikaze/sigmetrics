import { LIMITS, NATURES, STATS } from '../pokemon/pokemon.constants'
import { mapStats, sumStats } from '../pokemon/pokemon.helpers'
import type { Nature, Species, Stat, Stats } from '../pokemon/pokemon.types'
import {
  MIN_DEFENSE_WEIGHT,
  MIN_HP_WEIGHT,
  NATURE_FIT_MARGIN,
  NATURE_SCORE_FACTOR,
  UNUSED_ATTACK_WEIGHT,
} from './constants'

export type NatureFit = 'favorece' | 'prejudica' | 'neutra'

/**
 * ESTIMADO: quanto cada atributo importa para a espécie, de 0 a 1. Escolha do Sigmetrics, não é regra
 * do jogo e não foi testada contra resultados de batalha.
 *
 * Motivo: um IV alto só vale muito onde o Pokémon usa o atributo. A base da espécie é a pista de
 * para que ela foi feita.
 *
 * 1. base ÷ maior base: o atributo mais forte vale 1 e os outros, em proporção.
 * 2. ao quadrado: afasta os fracos. Sem isso, a VEL de um Tyranitar (61 contra 134) valeria quase
 *    metade do ATQ; com isso, um quinto. O expoente 2 é escolha, não há prova de que seja o ideal.
 * 3. atacante: escolhe entre ATQ e ATQ.ESP o de menor base e deixa 30% do peso, porque quase não usa.
 * 4. defensor e suporte: a função é aguentar, então VIDA, DEF e DEF.ESP nunca pesam pouco.
 *    A VIDA tem o mínimo maior porque vale contra golpes físicos e especiais.
 *
 * Ex., Tyranitar (atacante): VIDA 0,56 · ATQ 1 · DEF 0,67 · ATQ.ESP 0,15 · DEF.ESP 0,56 · VEL 0,21
 */
export function weights({ base, role }: Species): Stats {
  const highest = Math.max(...STATS.map((stat) => base[stat]))
  const relative = mapStats((stat) => (base[stat] / highest) ** 2)

  if (role === 'attacker') {
    const unused = base.atk >= base.spAtk ? 'spAtk' : 'atk'
    return { ...relative, [unused]: relative[unused] * UNUSED_ATTACK_WEIGHT }
  }
  return {
    ...relative,
    hp: Math.max(relative.hp, MIN_HP_WEIGHT),
    def: Math.max(relative.def, MIN_DEFENSE_WEIGHT),
    spDef: Math.max(relative.spDef, MIN_DEFENSE_WEIGHT),
  }
}

/**
 * Os atributos citados na recomendação: os três de maior peso.
 * Quem empatar com o terceiro entra junto, para não escolher um empatado ao acaso.
 */
export function mainStats(weight: Stats): readonly Stat[] {
  const ranked = [...STATS].sort((a, b) => weight[b] - weight[a])
  const cut = weight[ranked[2] ?? 'hp']
  return ranked.filter((stat) => weight[stat] >= cut)
}

/**
 * ESTIMADO: "os IVs altos caíram onde importa?", de 0 a 100.
 *
 * Funciona como média de prova com pesos: soma(peso × IV) ÷ máximo possível.
 * Motivo: dois exemplares com o mesmo total de IVs não valem o mesmo. IV 31 no ATQ de um Tyranitar
 * soma 31 × 1,00; o mesmo 31 no ATQ.ESP soma só 31 × 0,15.
 * IV 31 em tudo dá 100; IV 0 em tudo dá 0.
 */
export const ivFit = (weight: Stats, ivs: Stats): number =>
  Math.round((sumStats((s) => weight[s] * ivs[s]) / (LIMITS.iv.max * sumStats((s) => weight[s]))) * 100)

/**
 * O saldo da natureza para esta espécie: peso do que ela sobe menos o peso do que ela desce.
 * Motivo: +10% num atributo importante com −10% num inútil é bom; o contrário é ruim.
 * Nas neutras o atributo que sobe e o que desce é o mesmo, então dá 0.
 */
export const natureDelta = (weight: Stats, nature: Nature): number =>
  weight[NATURES[nature].up] - weight[NATURES[nature].down]

/** Traduz o saldo em palavra. A margem evita chamar de boa ou ruim uma natureza que quase não muda nada. */
export const natureFit = (delta: number): NatureFit =>
  delta > NATURE_FIT_MARGIN ? 'favorece' : delta < -NATURE_FIT_MARGIN ? 'prejudica' : 'neutra'

/**
 * ESTIMADO: a nota do exemplar, de 0 a 100 = encaixe dos IVs + saldo da natureza × 12.
 * Motivo do ×12: a natureza ajusta a nota sem mandar nela; no máximo soma ou tira 12 pontos.
 */
export const score = (fit: number, delta: number): number =>
  Math.max(0, Math.min(100, Math.round(fit + delta * NATURE_SCORE_FACTOR)))
