// Todos os números das contas. A ordem da fórmula está em computeStats.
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

// Genética: fórmula da calculadora do jogo
export const GENETICS_LEVEL = 100
/** IV médio usado para pesar a natureza */
export const GENETICS_AVERAGE_IV = 15.5
/** a fórmula conhecida vai só até a raridade Lendário */
export const GENETICS_MAX_RARITY = 1.8

// ESTIMADOS: pesos e limites escolhidos pelo Sigmetrics, não são regra do jogo.
// Os motivos completos estão nas funções de fit.ts.

/** o atacante quase não usa o segundo ataque: sobra pouco peso, mas não zero */
export const UNUSED_ATTACK_WEIGHT = 0.3
/** quem não é atacante precisa aguentar: a VIDA nunca pesa menos que isto */
export const MIN_HP_WEIGHT = 0.8
/** o mesmo para DEF e DEF.ESP, um pouco abaixo da VIDA, que vale contra os dois tipos de golpe */
export const MIN_DEFENSE_WEIGHT = 0.7
/** quantos pontos da nota vale o saldo da natureza; limita o efeito dela */
export const NATURE_SCORE_FACTOR = 12
/** saldo abaixo disto é pequeno demais para dizer que a natureza favorece ou prejudica */
export const NATURE_FIT_MARGIN = 0.2
/** IV contado como ponto forte: cerca de três quartos do máximo (31) para cima */
export const HIGH_IV = 24
/** IV contado como ponto fraco: cerca de um terço do máximo para baixo */
export const LOW_IV = 10
