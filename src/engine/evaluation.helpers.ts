import { FLAT_BONUS, HP_FACTOR, LEVEL_DIVISOR, MIN_STAT, STAT_COEFFICIENT } from './formula.constants'
import { NATURES, STATS } from './pokemon/pokemon.constants'
import { mapStats, NATURE_NAMES, natureMult, sumStats } from './pokemon/pokemon.helpers'
import type { RarityMult, Species, Specimen, Stat, Stats, Tier } from './pokemon/pokemon.types'

export type NatureFit = 'favorece' | 'prejudica' | 'neutra'

/**
 * Resultado da avaliação de um exemplar numa espécie.
 * Nos exemplos: Tyranitar Lendário, nível 319, quirky, IVs 30/29/7/27/14/27
 * (VIDA, ATQ, DEF, ATQ.ESP, DEF.ESP, VEL).
 * "peso" é o de weights(); o que está marcado como ESTIMADO é do Sigmetrics, não é regra do jogo.
 */
export interface Evaluation {
  readonly species: Species
  /**
   * Os seis atributos como aparecem na ficha: computeStats, com a VIDA × HP_FACTOR.
   * Ex.: 19968, 1082, 830, 794, 783, 547.
   */
  readonly stats: Stats
  /** Soma dos atributos, com a VIDA sem HP_FACTOR, × raridade. Ex.: 4868 × 1,8 = 8762. */
  readonly power: number
  /**
   * De 0 a 100, quanto o exemplar chega do teto da espécie (ver computeGenetics). Ex.: 95.
   * A fórmula conhecida vai só até a raridade Lendário.
   */
  readonly genetics: number | 'sem cálculo'
  /**
   * ESTIMADO, de 0 a 100: quanto os IVs altos caem nos atributos que importam.
   * soma(peso × IV) ÷ (31 × soma dos pesos). Ex.: 70.
   */
  readonly ivFit: number
  /**
   * delta = peso do atributo que a natureza sobe − peso do que ela desce (0 nas neutras).
   * Acima de 0,2 'favorece'; abaixo de −0,2 'prejudica'; senão 'neutra'. Ex.: quirky, delta 0, 'neutra'.
   */
  readonly natureFit: NatureFit
  /** ESTIMADO: a nota da recomendação, ivFit + delta × 12, entre 0 e 100. Ex.: 70. Com adamant seria 80. */
  readonly score: number
  /** Caixa da espécie na tier list, normal ou shiny conforme o exemplar. Ex.: 'Tier 2'. */
  readonly tier: Tier
  /** ESTIMADO: os três atributos de maior peso e quem empatar com o terceiro. Ex.: ATQ, DEF, VIDA, DEF.ESP. */
  readonly keyStats: readonly Stat[]
  /** Os de keyStats com IV 24 ou mais. Ex.: ATQ (29) e VIDA (30). */
  readonly strengths: readonly Stat[]
  /** Os de keyStats com IV 10 ou menos. Ex.: DEF (7). */
  readonly weaknesses: readonly Stat[]
}

const rawStat = (base: number, iv: number, level: number, stat: Stat) =>
  Math.floor((2 * base + iv) * STAT_COEFFICIENT * (level / LEVEL_DIVISOR)) + (stat === 'hp' ? 0 : FLAT_BONUS)

const scale = (value: number, factor: number) => Math.max(MIN_STAT, Math.round(value * factor))

/**
 * Fórmula dos atributos, na ordem em que é aplicada a cada um:
 *
 * 1. valor = corta_decimais((2 × base + IV) × STAT_COEFFICIENT × nível ÷ LEVEL_DIVISOR)
 * 2. soma FLAT_BONUS (menos na VIDA)
 * 3. × raridade
 * 4. × multiplicador da espécie, PvE ou PvP, normal ou shiny (menos na VEL)
 * 5. × natureza: NATURE_BOOST, NATURE_PENALTY ou 1 (menos na VIDA)
 *
 * Cada multiplicação dos passos 3 a 5 arredonda para o inteiro mais próximo, com mínimo MIN_STAT.
 * Fora daqui: a VIDA mostrada é × HP_FACTOR, e o POWER (computePower) soma os atributos,
 * com a VIDA sem esse fator, e multiplica pela raridade de novo.
 *
 * Exemplo completo: Tyranitar normal, nível 319, Lendário (× 1,8), natureza quirky (neutra),
 * PvE (multiplicador da espécie × 1,00).
 *
 * atributo  base  IV  2×base+IV  ×0,63×3,19  corta, +bônus  ×1,8  ×espécie  ×natureza  na ficha
 * VIDA       100  30        230      462,23            462   832       832          -    19.968
 * ATQ        134  29        297      596,88            601  1082      1082       1082     1.082
 * DEF        110   7        227      456,20            461   830       830        830       830
 * ATQ.ESP     95  27        217      436,10            441   794       794        794       794
 * DEF.ESP    100  14        214      430,08            435   783       783        783       783
 * VEL         61  27        149      299,45            304   547         -        547       547
 *
 * VIDA na ficha: 832 × 24 = 19.968
 * POWER: (832 + 1082 + 830 + 794 + 783 + 547) × 1,8 = 4868 × 1,8 = 8762,4 → 8762
 */
export function computeStats(
  { base, scaling }: Pick<Species, 'base' | 'scaling'>,
  { ivs, level, rarity, nature, shiny, mode }: Specimen,
): Stats {
  const factor = scaling[shiny ? 'shiny' : 'normal'][mode]
  return mapStats((stat) => {
    let value = scale(rawStat(base[stat], ivs[stat], level, stat), rarity)
    if (stat !== 'speed') value = scale(value, factor)
    if (stat !== 'hp') value = scale(value, natureMult(nature, stat))
    return value
  })
}

export const computePower = (stats: Stats, rarity: RarityMult): number =>
  Math.round(sumStats((stat) => stats[stat]) * rarity)

function geneticValue(base: Stats, { ivs, rarity, nature }: Pick<Specimen, 'ivs' | 'rarity' | 'nature'>) {
  const average = (stat: Stat) => rawStat(base[stat], 15.5, 100, stat)
  const natureFactor = sumStats((stat) => average(stat) * natureMult(nature, stat)) / sumStats(average)
  return sumStats((stat) => rawStat(base[stat], ivs[stat], 100, stat)) * rarity * rarity * natureFactor
}

const GENETICS_MAX_RARITY = 1.8
const PERFECT_IVS = mapStats(() => 31)

/**
 * Percentual de genética: quanto o exemplar chega do teto da própria espécie.
 *
 * valor = soma dos atributos no nível 100, antes dos multiplicadores
 *         × raridade² × fator da natureza (média ponderada dos atributos com IV 15,5)
 * teto  = o mesmo valor com IVs 31, Lendário e a melhor natureza
 * resultado = corta_decimais(valor ÷ teto × 100), entre 0 e 100
 */
export function computeGenetics(base: Stats, specimen: Specimen): number {
  const ceiling = Math.max(
    ...NATURE_NAMES.map((nature) => geneticValue(base, { ivs: PERFECT_IVS, rarity: GENETICS_MAX_RARITY, nature })),
  )
  return Math.max(0, Math.min(100, Math.floor((geneticValue(base, specimen) / ceiling) * 100)))
}

/**
 * ESTIMADO: peso de cada IV conforme os atributos-base e a função. Não é regra do jogo.
 *
 * peso = (base ÷ maior base)²
 * atacante: o ataque menos usado vale 30% disso
 * defensor e suporte: VIDA pesa no mínimo 0,8; DEF e DEF.ESP, no mínimo 0,7
 *
 * Ex., Tyranitar (atacante): VIDA 0,56 · ATQ 1 · DEF 0,67 · ATQ.ESP 0,15 · DEF.ESP 0,56 · VEL 0,21
 */
export function weights({ base, role }: Species): Stats {
  const highest = Math.max(...STATS.map((stat) => base[stat]))
  const relative = mapStats((stat) => (base[stat] / highest) ** 2)

  if (role === 'attacker') {
    // o ataque menos usado pela espécie quase não conta
    const unused = base.atk >= base.spAtk ? 'spAtk' : 'atk'
    return { ...relative, [unused]: relative[unused] * 0.3 }
  }
  return {
    ...relative,
    hp: Math.max(relative.hp, 0.8),
    def: Math.max(relative.def, 0.7),
    spDef: Math.max(relative.spDef, 0.7),
  }
}

/** Os três de maior peso e quem empatar com o terceiro. */
function mainStats(weight: Stats): readonly Stat[] {
  const ranked = [...STATS].sort((a, b) => weight[b] - weight[a])
  const cut = weight[ranked[2] ?? 'hp']
  return ranked.filter((stat) => weight[stat] >= cut)
}

export function evaluate(species: Species, specimen: Specimen): Evaluation {
  const { ivs, rarity, nature, shiny } = specimen
  const stats = computeStats(species, specimen)
  const weight = weights(species)
  const ivFit = Math.round((sumStats((s) => weight[s] * ivs[s]) / (31 * sumStats((s) => weight[s]))) * 100)
  const delta = weight[NATURES[nature].up] - weight[NATURES[nature].down]
  const keyStats = mainStats(weight)

  return {
    species,
    stats: { ...stats, hp: stats.hp * HP_FACTOR },
    ivFit,
    power: computePower(stats, rarity),
    genetics: rarity > GENETICS_MAX_RARITY ? 'sem cálculo' : computeGenetics(species.base, specimen),
    natureFit: delta > 0.2 ? 'favorece' : delta < -0.2 ? 'prejudica' : 'neutra',
    score: Math.max(0, Math.min(100, Math.round(ivFit + delta * 12))),
    tier: species.tiers[shiny ? 'shiny' : 'normal'],
    keyStats,
    strengths: keyStats.filter((s) => ivs[s] >= 24),
    weaknesses: keyStats.filter((s) => ivs[s] <= 10),
  }
}
