import { bio } from '../data/conteudo'
import CursorPixel from './CursorPixel'
import useEntrada from '../hooks/useEntrada'

// Paleta de 16 cores do Paint (também usada como chave das ferramentas da lateral).
const cores = ['#000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#fff', '#c0c0c0', '#f00', '#ff0', '#0f0', '#0ff', '#00f', '#f0f']

/**
 * Janela no estilo do Paint antigo com a bio dentro.
 * No desktop ela "invade" a seção de skills (margem negativa `md:-mb-72`) e o texto
 * rola só dentro da janela (`overscroll-contain` não deixa a rolagem passar para a página).
 * A bio vem de `bio` em data/conteudo.js: cada parágrafo é uma lista de textos e
 * trechos `{ destaque }`, que aparecem em verde.
 */
function JanelaPaint() {
  const [ref, entrada] = useEntrada('direita')

  return (
    <div ref={ref} className={`${entrada} janela-95 relative w-full max-w-[560px] rotate-[-4deg] text-[13px] md:-mb-72`}>
      <div className="flex items-center justify-between bg-gradient-to-r from-[#000080] to-[#1084d0] px-2 py-1 text-white">
        <span className="font-sans text-xs">untitled - Paint</span>
        <span className="flex gap-1" aria-hidden="true">
          {['_', '□', '×'].map((b) => (
            <span key={b} className="janela-95 grid h-4 w-4 place-items-center p-0 text-[10px] leading-none text-black">{b}</span>
          ))}
        </span>
      </div>
      <div className="flex gap-3 px-2 py-0.5 text-xs text-black" aria-hidden="true">
        {['File', 'Edit', 'View', 'Image', 'Colors', 'Help'].map((m) => <span key={m}><u>{m[0]}</u>{m.slice(1)}</span>)}
      </div>
      <div className="flex">
        <div className="grid w-12 shrink-0 grid-cols-2 content-start gap-0.5 p-1" aria-hidden="true">
          {cores.map((c) => <span key={c} className="janela-95 h-4 p-0" />)}
        </div>
        <div className="rolagem-95 h-[60vh] flex-1 space-y-3 overflow-y-auto overscroll-contain border-2 border-[#808080] bg-white p-5 font-rounded font-extrabold leading-snug text-cafe md:h-[560px]">
          {bio.map((partes, i) => (
            <p key={i}>
              {partes.map((p, j) => (typeof p === 'string' ? p : <strong key={j} className="text-musgo">{p.destaque}</strong>))}
            </p>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-0.5 p-1" aria-hidden="true">
        {cores.map((c) => <span key={c} className="h-3.5 w-3.5 border border-[#404040]" style={{ background: c }} />)}
      </div>
    </div>
  )
}

/**
 * Seção "Quem eu sou": colagem de fotos (chega da esquerda), título (chega da direita),
 * janela do Paint com a bio e o cursor flutuante.
 * Fica acima da seção de skills (`z-20`) para a janela poder sobrepô-la.
 */
export default function QuemSou() {
  const [tituloRef, entrada] = useEntrada('direita', 0.5)
  const [fotosRef, entradaFotos] = useEntrada('esquerda')

  return (
    <section id="quem-sou" aria-labelledby="titulo-quem-sou" className="pautado relative z-20 overflow-x-clip px-6 py-20 md:pb-0">
      <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-[1fr_1.2fr]">
        {/* Colagem de fotos */}
        <div ref={fotosRef} className={`relative mx-auto h-[460px] w-full max-w-[520px] md:h-[640px] ${entradaFotos}`}>
          <img src="/img/cabine.jpg" alt="Tira de fotos de cabine de Ana Beatriz" loading="lazy" className="absolute left-0 top-0 z-10 w-[38%] -rotate-6 shadow-lg" />
          <img src="/img/macbook.png" alt="" loading="lazy" className="absolute right-0 top-[6%] w-[62%]" />
          <img src="/img/ana-crianca.png" alt="Ana Beatriz criança andando de bicicleta" loading="lazy" className="absolute bottom-0 left-[22%] z-20 w-[62%]" />
        </div>

        <div className="relative flex flex-col items-center gap-10 md:items-start">
          <h2 ref={tituloRef} id="titulo-quem-sou" className={`relative self-end ${entrada} font-display text-6xl leading-[.85] text-broto drop-shadow-sm md:mr-10 md:text-8xl`}>
            QUEM<br />SOU
            <span aria-hidden="true" className="absolute left-[-18%] top-[18%] font-script text-7xl font-normal text-cafe md:text-9xl">Eu</span>
            <span className="sr-only">Quem eu sou</span>
          </h2>
          <JanelaPaint />
          <CursorPixel className="pointer-events-none absolute -right-2 top-1/2 hidden w-14 animate-flutua md:block" />
        </div>
      </div>
    </section>
  )
}
