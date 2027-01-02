// Os limites das decisões. Todos ESTIMADOS: escolhidos pelo Sigmetrics, não são regra do jogo.

/**
 * Diferença de nota que conta como empate. A nota é estimativa: poucos pontos não bastam
 * para dizer que um caminho é melhor que outro.
 */
export const TIE_MARGIN = 3

// Nota mínima para valer o investimento. Uma espécie de tier alta continua boa com IVs medianos;
// numa de tier baixa, só um exemplar acima da média compensa os recursos gastos.
export const MIN_SCORE_HIGH_TIER = 35
/** também vale quando a tier não é conhecida */
export const MIN_SCORE_MID_TIER = 45
export const MIN_SCORE_LOW_TIER = 55

/** desta para cima a tier conta como alta */
export const HIGH_TIER = 'Tier 2'
/** desta para baixo a tier conta como baixa */
export const LOW_TIER = 'Tier 5'

/** nota a partir da qual os IVs contam como ótimos: três quartos do caminho até o perfeito */
export const GREAT_SCORE = 75

/** raridade que soma um ponto no selo (Épico) */
export const QUALITY_HIGH_RARITY = 1.6
/** abaixo disto (Fraco e Comum) o selo perde um ponto; 1,2 é o Incomum */
export const QUALITY_LOW_RARITY = 1.2

/** pontos para o selo 'Ótimo': exige pelo menos duas qualidades */
export const GREAT_POINTS = 2
/** pontos para o selo 'Bom'; abaixo disto é 'Mediano' */
export const GOOD_POINTS = 0

/** raridade a partir da qual vale guardar o exemplar, mesmo que não vá para a batalha (Épico) */
export const COLLECTIBLE_RARITY = 1.6
