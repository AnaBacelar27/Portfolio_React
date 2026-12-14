import { useState } from 'react'

// Abertura do projeto: tela preta com o logo surgindo.
// O estado visivel começa true; some no fim da animação ou com um clique.
function Abertura({ logo }) {
  const [visivel, setVisivel] = useState(true)

  function terminarAnimacao(e) {
    // só a animação da própria tela conta (a do logo, que fica dentro, também avisa aqui)
    if (e.target === e.currentTarget) setVisivel(false)
  }

  if (!visivel) {
    return null
  }

  return (
    <button
      type="button"
      aria-label="Pular abertura"
      onClick={() => setVisivel(false)}
      onAnimationEnd={terminarAnimacao}
      className="fixed inset-0 z-50 grid animate-some place-items-center bg-black"
    >
      <img src={logo} alt="" className="w-[60vw] max-w-[420px] animate-logo" />
    </button>
  )
}

export default Abertura
