import useEntrada from '../hooks/useEntrada'
import { contatos } from '../data/conteudo'

// Ícones dos contatos (Bootstrap Icons / Octicons, viewBox 0 0 16 16), pelo nome em `contatos`.
const icones = {
  GitHub: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z',
  LinkedIn: 'M0 1.15C0 .52.52 0 1.15 0h13.7C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.15 1.15H1.15C.52 16 0 15.48 0 14.85zM4.94 13.4V6.17H2.54v7.23zM3.74 5.18c.84 0 1.36-.56 1.36-1.25-.02-.71-.52-1.25-1.34-1.25s-1.36.54-1.36 1.25c0 .69.52 1.25 1.32 1.25zm4.91 8.22V9.36c0-.22.02-.43.08-.58.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.87h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.29 0-1.86.71-2.18 1.21V6.17h-2.4c.03.68 0 7.23 0 7.23z',
  Email: 'M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z',
}

/**
 * Seção final "Vamos construir juntos?" e rodapé.
 * - aviso "Achievement Made! The End?" chega da esquerda;
 * - o título, centralizado, sobe de baixo;
 * - rodapé com os links de `contatos` (links externos abrem em nova aba).
 */
export default function Cta() {
  const [avisoRef, entradaAviso] = useEntrada('esquerda')
  const [tituloRef, entrada] = useEntrada('baixo', 0.5)

  return (
    <section id="cta" aria-labelledby="titulo-cta" className="granulado relative flex min-h-[90svh] items-center justify-center overflow-hidden bg-folha px-6 pb-36 pt-24">
      {/* "conquista" que desliza quando a seção aparece */}
      <div ref={avisoRef} role="status" className={`${entradaAviso} absolute left-4 top-10 flex items-center gap-3 rounded border-2 border-[#555] bg-[#212121] px-4 py-2 font-pixel text-xl leading-5 shadow-lg`}>
        <span aria-hidden="true" className="text-2xl">🎓</span>
        <span>
          <span className="block text-[#FFFF55]">Achievement Made!</span>
          <span className="block text-white">The End?</span>
        </span>
      </div>

      <h2 ref={tituloRef} id="titulo-cta" className={`relative text-left ${entrada}`}>
        <span className="block font-serif text-6xl text-creme/90 md:text-8xl">Vamos</span>
        <span className="block font-display text-6xl leading-[.9] text-cafe md:text-[130px]">CONS</span>
        <span aria-hidden="true" className="absolute right-[-12%] top-[46%] font-script text-6xl text-creme/90 md:text-9xl">Juntos?</span>
        <span className="block pl-[35%] font-display text-6xl leading-[.9] text-cafe md:text-[130px]">TRUIR</span>
        <span className="sr-only"> juntos?</span>
      </h2>

      <footer className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-3 font-sans text-sm text-cafe/70">
        <ul className="flex gap-3">
          {contatos.map(({ nome, url }) => (
            <li key={nome}>
              <a
                href={url}
                target={url.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-cafe px-4 py-2 font-medium text-creme transition hover:-translate-y-0.5 hover:bg-cafe/85"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 fill-current"><path d={icones[nome]} /></svg>
                {nome}
              </a>
            </li>
          ))}
        </ul>
        © 2026 Ana Beatriz Bacelar
      </footer>
    </section>
  )
}
