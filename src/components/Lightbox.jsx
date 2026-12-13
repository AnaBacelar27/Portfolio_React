import { useEffect } from 'react'

// Teclas de navegação → quanto andar na lista.
const passos = { ArrowLeft: -1, ArrowRight: 1 }
// Anda `passo` posições, dando a volta no fim/início da lista.
const girar = (i, passo, total) => (i + passo + total) % total
const botao = 'absolute grid h-11 w-11 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/30'

/**
 * Peça do projeto ampliada em tela cheia.
 * Esc fecha; ← e → navegam (dando a volta); clicar fora da imagem fecha.
 * Enquanto está aberto, trava a rolagem da página e põe o foco no botão de fechar.
 *
 * @param {object} props
 * @param {{ src: string, alt: string }[]} props.pecas Todas as peças do projeto.
 * @param {number | null} props.indice Peça aberta (`null` = fechado).
 * @param {(i: number | null | ((i: number) => number)) => void} props.setIndice Setter do estado do pai.
 */
export default function Lightbox({ pecas, indice, setIndice }) {
  const aberta = indice !== null
  const total = pecas.length

  useEffect(() => {
    if (!aberta) return
    const tecla = ({ key }) => {
      if (key === 'Escape') setIndice(null)
      else if (passos[key]) setIndice((i) => girar(i, passos[key], total))
    }
    document.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.style.overflow = ''
    }
  }, [aberta, total, setIndice])

  if (!aberta) return null
  const peca = pecas[indice]
  const ir = (passo) => (e) => {
    e.stopPropagation()
    setIndice(girar(indice, passo, total))
  }

  // Clicar no fundo (ou no ×) fecha; o clique na imagem não sobe até o fundo.
  return (
    <div role="dialog" aria-modal="true" aria-label={peca.alt} onClick={() => setIndice(null)} className="fixed inset-0 z-50 flex animate-surge items-center justify-center bg-black/90 p-6">
      <img src={peca.src} alt={peca.alt} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-full object-contain md:max-w-5xl" />
      <button type="button" autoFocus className={`${botao} right-5 top-5`} aria-label="Fechar">×</button>
      <button type="button" onClick={ir(-1)} className={`${botao} left-3 top-1/2 -translate-y-1/2`} aria-label="Peça anterior">‹</button>
      <button type="button" onClick={ir(1)} className={`${botao} right-3 top-1/2 -translate-y-1/2`} aria-label="Próxima peça">›</button>
    </div>
  )
}
