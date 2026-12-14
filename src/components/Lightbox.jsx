const botao = 'absolute grid h-11 w-11 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/30'

// Peça do projeto ampliada em tela cheia. Componente sem estado:
// quem guarda qual peça está aberta é a página Projeto, que passa
// as funções aoFechar e aoMudar. Esc fecha; ← e → navegam; clicar fora fecha.
function Lightbox({ pecas, numero, aoFechar, aoMudar }) {
  if (numero === null) {
    return null
  }

  const peca = pecas[numero]

  function tecla(e) {
    if (e.key === 'Escape') aoFechar()
    if (e.key === 'ArrowLeft') aoMudar(-1)
    if (e.key === 'ArrowRight') aoMudar(1)
  }

  // stopPropagation: o clique não sobe até o fundo (que fecharia o lightbox)
  function mudar(e, passo) {
    e.stopPropagation()
    aoMudar(passo)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={peca.alt}
      tabIndex={-1}
      onClick={aoFechar}
      onKeyDown={tecla}
      className="fixed inset-0 z-50 flex animate-surge items-center justify-center bg-black/90 p-6"
    >
      <img src={peca.src} alt={peca.alt} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-full object-contain md:max-w-5xl" />
      <button type="button" autoFocus aria-label="Fechar" className={`${botao} top-5 right-5`}>×</button>
      <button type="button" onClick={(e) => mudar(e, -1)} aria-label="Peça anterior" className={`${botao} top-1/2 left-3 -translate-y-1/2`}>‹</button>
      <button type="button" onClick={(e) => mudar(e, 1)} aria-label="Próxima peça" className={`${botao} top-1/2 right-3 -translate-y-1/2`}>›</button>
    </div>
  )
}

export default Lightbox
