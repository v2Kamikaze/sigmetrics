import { NATURES } from '../pokemon/pokemon.constants'
import { isNeutral, mapStats, sumStats } from '../pokemon/pokemon.helpers'
import type { Nature, RarityMult, Species, Specimen, Stat, Stats } from '../pokemon/pokemon.types'
import { FLAT_BONUS, LEVEL_DIVISOR, MIN_STAT, NATURE_BOOST, NATURE_PENALTY, STAT_COEFFICIENT } from './constants'

/** Passos 1 e 2 da fórmula: antes de qualquer multiplicador. */
export const rawStat = (base: number, iv: number, level: number, stat: Stat) =>
  Math.floor((2 * base + iv) * STAT_COEFFICIENT * (level / LEVEL_DIVISOR)) + (stat === 'hp' ? 0 : FLAT_BONUS)

const scale = (value: number, factor: number) => Math.max(MIN_STAT, Math.round(value * factor))

/** Passo 5: quanto a natureza multiplica o atributo. */
export function natureMult(nature: Nature, stat: Stat): number {
  if (isNeutral(nature)) return 1
  const { up, down } = NATURES[nature]
  if (up === stat) return NATURE_BOOST
  return down === stat ? NATURE_PENALTY : 1
}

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
