// Números fixos da fórmula de atributos; a ordem das contas está em computeStats.
// As raridades e seus valores ficam em RARITIES (pokemon.constants.ts).

/** multiplica (2 × base + IV) em todos os atributos */
export const STAT_COEFFICIENT = 0.63

/** o nível entra na conta dividido por este valor */
export const LEVEL_DIVISOR = 100

/** somado a todos os atributos, menos à VIDA */
export const FLAT_BONUS = 5

/** nenhum atributo fica abaixo disto depois dos multiplicadores */
export const MIN_STAT = 1

export const NATURE_BOOST = 1.1
export const NATURE_PENALTY = 0.9

/** A ficha do jogo mostra a VIDA 24 vezes maior que a da calculadora. O POWER não usa esse fator. */
export const HP_FACTOR = 24
