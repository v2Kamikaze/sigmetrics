interface Props {
  id: number
  shiny: boolean
  name: string
  className: string
}

/** Arquivos locais em public/sprites (gerados por `npm run sprites`). A pasta 3d está guardada, sem uso por ora. */
export function Sprite({ id, shiny, name, className }: Props) {
  const src = `${import.meta.env.BASE_URL}sprites/pixel/${shiny ? 'shiny' : 'normal'}/${id}.webp`
  return (
    <img className={`object-contain [image-rendering:pixelated] ${className}`} src={src} alt={name} loading="lazy" />
  )
}
