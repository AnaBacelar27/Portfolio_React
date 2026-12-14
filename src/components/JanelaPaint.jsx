import { bio } from '../data/conteudo.js'

// Paleta de 16 cores do Paint
const cores = ['#000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#fff', '#c0c0c0', '#f00', '#ff0', '#0f0', '#0ff', '#00f', '#f0f']
const menuPaint = ['File', 'Edit', 'View', 'Image', 'Colors', 'Help']

// Janela no estilo do Paint antigo com a bio dentro.
// No computador ela "invade" a seção de skills (md:-mb-72) e o texto rola só
// dentro da janela (overscroll-contain não deixa a rolagem passar para a página).
// Cada parágrafo da bio é uma lista de textos e trechos { destaque }, em verde.
function JanelaPaint() {
  return (
    <div className="janela-95 relative w-full max-w-[560px] rotate-[-4deg] text-[13px] entra-direita md:-mb-72">
      <div className="flex items-center justify-between bg-linear-to-r from-[#000080] to-[#1084d0] px-2 py-1 text-white">
        <span className="font-sans text-xs">untitled - Paint</span>
        <span className="flex gap-1" aria-hidden="true">
          {['_', '□', '×'].map((b) => (
            <span key={b} className="janela-95 grid h-4 w-4 place-items-center p-0 text-[10px] leading-none text-black">{b}</span>
          ))}
        </span>
      </div>
      <div className="flex gap-3 px-2 py-0.5 text-xs text-black" aria-hidden="true">
        {menuPaint.map((item) => (
          <span key={item}><u>{item[0]}</u>{item.slice(1)}</span>
        ))}
      </div>
      <div className="flex">
        <div className="grid w-12 shrink-0 grid-cols-2 content-start gap-0.5 p-1" aria-hidden="true">
          {cores.map((cor) => <span key={cor} className="janela-95 h-4 p-0" />)}
        </div>
        <div className="rolagem-95 h-[60vh] flex-1 space-y-3 overflow-y-auto overscroll-contain border-2 border-[#808080] bg-white p-5 font-rounded leading-snug font-extrabold text-cafe md:h-[560px]">
          {bio.map((partes, i) => (
            <p key={i}>
              {partes.map((parte, j) => (typeof parte === 'string' ? parte : <strong key={j} className="text-musgo">{parte.destaque}</strong>))}
            </p>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-0.5 p-1" aria-hidden="true">
        {cores.map((cor) => <span key={cor} className="h-3.5 w-3.5 border border-[#404040]" style={{ background: cor }} />)}
      </div>
    </div>
  )
}

export default JanelaPaint
