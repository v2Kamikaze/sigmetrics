const GLYPHS: Record<string, readonly string[]> = {
  S: ['.######', '#######', '##.....', '######.', '.######', '.....##', '#######', '######.'],
  I: ['####', '####', '.##.', '.##.', '.##.', '.##.', '####', '####'],
  G: ['.######', '#######', '##.....', '##.....', '##.####', '##...##', '#######', '.######'],
  M: ['##...##', '###.###', '#######', '#######', '##.#.##', '##...##', '##...##', '##...##'],
  E: ['######', '######', '##....', '#####.', '#####.', '##....', '######', '######'],
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..'],
  R: ['######.', '#######', '##...##', '#######', '######.', '##.##..', '##..##.', '##...##'],
  C: ['.#####', '######', '##....', '##....', '##....', '##....', '######', '.#####'],
}
const WORD = [...'SIGMETRICS']
const MARGIN = 3

type Pixel = readonly [number, number]

/** Os pixels das letras, lado a lado. */
function pixels(): Pixel[] {
  let left = MARGIN
  return WORD.flatMap((char) => {
    const rows = GLYPHS[char] ?? []
    const x0 = left
    left += (rows[0]?.length ?? 0) + 3
    return rows.flatMap((row, y) => [...row].flatMap((c, x) => (c === '#' ? [[x0 + x, MARGIN + y] as Pixel] : [])))
  })
}

/** Engrossa o desenho em `radius` pixels, com quinas retas. */
function grow(shape: readonly Pixel[], radius: number): Pixel[] {
  const found = new Map<string, Pixel>()
  for (const [x, y] of shape)
    for (let dx = -radius; dx <= radius; dx++)
      for (let dy = -radius; dy <= radius; dy++) found.set(`${x + dx},${y + dy}`, [x + dx, y + dy])
  return [...found.values()]
}

const path = (shape: readonly Pixel[], drop = 0) => shape.map(([x, y]) => `M${x} ${y + drop}h1v1h-1z`).join('')

function Wordmark() {
  const face = pixels()
  const width = Math.max(...face.map(([x]) => x)) + MARGIN + 1
  const height = Math.max(...face.map(([, y]) => y)) + MARGIN + 2
  const blue = grow(face, 1)
  const dark = grow(face, 2)
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-7 w-auto max-w-full sm:h-9"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Sigmetrics"
    >
      <path d={path(dark, 1)} fill="#0b0a18" />
      <path d={path(dark)} fill="#16213f" />
      <path d={path(blue)} fill="#3b73d1" />
      <path d={path(face)} fill="#ffd21f" />
      {/* brilho em cima e sombra embaixo de cada letra */}
      <path d={path(face.filter(([x, y]) => !face.some(([a, b]) => a === x && b === y - 1)))} fill="#fff3a8" />
      <path d={path(face.filter(([x, y]) => !face.some(([a, b]) => a === x && b === y + 1)))} fill="#d99a00" />
    </svg>
  )
}

/** Letreiro desenhado pixel a pixel; o ícone da aba (index.html) repete o S. */
export function Logo() {
  return <Wordmark />
}
