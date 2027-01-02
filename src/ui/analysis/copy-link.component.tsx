import { useState } from 'react'

export function CopyLink() {
  const [status, setStatus] = useState('Copiar link')

  const copy = () => {
    const url = window.location.href.split('#')[0] ?? window.location.href
    // o navegador pode negar o acesso à área de transferência
    Promise.resolve(navigator.clipboard?.writeText(url)).then(
      () => setStatus(navigator.clipboard ? 'Link copiado' : 'Copie pela barra de endereço'),
      () => setStatus('Copie pela barra de endereço'),
    )
  }

  return (
    <button
      type="button"
      className="key mt-2 px-3.5 py-1.5 text-sm"
      onClick={copy}
      onBlur={() => setStatus('Copiar link')}
    >
      {status}
    </button>
  )
}
