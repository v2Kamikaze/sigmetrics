type SpriteProps = {
  id: number
  shiny: boolean
  name: string
  className: string
}

/** Arquivos locais em public/sprites (gerados por `npm run sprites`). A pasta 3d está guardada, sem uso por ora. */
const spriteSrc = (id: number, shiny: boolean) =>
  `${import.meta.env.BASE_URL}sprites/pixel/${shiny ? 'shiny' : 'normal'}/${id}.webp`

export function Sprite({ id, shiny, name, className }: SpriteProps) {
  return (
    <img
      className={`object-contain [image-rendering:pixelated] ${className}`}
      src={spriteSrc(id, shiny)}
      alt={name}
      loading="lazy"
    />
  )
}
