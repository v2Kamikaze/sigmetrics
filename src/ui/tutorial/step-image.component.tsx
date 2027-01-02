type StepImageProps = {
  id: string
  title: string
}

/** Foto da tela com o lugar de clicar marcado, na versão do aparelho e do tema. */
export function StepImage({ id, title }: StepImageProps) {
  const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  const source = (device: 'desktop' | 'mobile') => `${import.meta.env.BASE_URL}tutorial/${id}-${device}-${theme}.webp`

  return (
    <picture className="my-3 grid h-[46dvh] sm:h-[60dvh] place-items-center rounded-xs border border-line bg-well p-2">
      <source media="(max-width: 639px)" srcSet={source('mobile')} />
      <img src={source('desktop')} alt={`Onde clicar: ${title}`} className="max-h-full min-h-0 object-contain" />
    </picture>
  )
}
