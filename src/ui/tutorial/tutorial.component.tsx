import { useEffect, useRef, useState } from 'react'
import { StepImage } from './step-image.component'
import { STEPS } from './steps.constants'

const SEEN_KEY = 'tutorial'

/** Passo a passo da primeira visita; o botão "?" abre de novo. */
export function Tutorial() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const step = STEPS[index] ?? STEPS[0]
  const last = index === STEPS.length - 1

  const [shown, setShown] = useState(false)

  const open = () => {
    setIndex(0)
    setShown(true)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()

  useEffect(() => {
    if (!localStorage.getItem(SEEN_KEY) && !dialog.current?.open) {
      dialog.current?.showModal()
      setShown(true)
    }
  }, [])

  return (
    <>
      <button type="button" className="key px-3 py-1.5 font-extrabold" aria-label="Como usar" onClick={open}>
        ?
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="tutorial-title"
        className="m-auto max-h-[94dvh] w-[min(94vw,680px)] sm:w-[min(94vw,1040px)] sm:max-w-none overflow-y-auto rounded-xs border-2 border-acc bg-panel p-5 text-ink shadow-block backdrop:bg-black/65 whitespace-normal"
        // fechar de qualquer jeito (botões ou Esc) conta como visto
        onClose={() => {
          localStorage.setItem(SEEN_KEY, 'visto')
          setShown(false)
        }}
      >
        <p className="text-sm text-muted">
          Passo {index + 1} de {STEPS.length}
        </p>
        <h2 id="tutorial-title" className="my-2 text-xl font-extrabold text-gold">
          {step.title}
        </h2>
        <p className="min-h-18 text-[15px] leading-relaxed">{step.text}</p>
        {/* só monta aberto, para não baixar imagem de quem já viu */}
        {shown && <StepImage id={step.id} title={step.title} />}
        {/* invertido: o avanço vem primeiro no HTML para receber o foco quando o diálogo abre */}
        <div className="mt-4 flex flex-row-reverse items-center gap-2">
          <button
            type="button"
            className="key border-acc! px-3.5 py-1.5 font-extrabold"
            onClick={() => (last ? close() : setIndex(index + 1))}
          >
            {last ? 'Começar' : 'Próximo'}
          </button>
          {index > 0 && (
            <button type="button" className="key px-3.5 py-1.5" onClick={() => setIndex(index - 1)}>
              Voltar
            </button>
          )}
          <button type="button" className="mr-auto text-sm text-muted underline underline-offset-4" onClick={close}>
            Pular
          </button>
        </div>
      </dialog>
    </>
  )
}
