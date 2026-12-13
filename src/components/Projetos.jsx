import { Link } from 'react-router-dom'
import { projetos } from '../data/conteudo'
import TituloSecao from './TituloSecao'
import useEntrada from '../hooks/useEntrada'

/**
 * Seção "Meus Projetos": janela no estilo do Finder ("Recente") com uma pasta por projeto.
 * Cada pasta é um <Link> para `/projetos/:slug`. A janela chega da esquerda.
 */
export default function Projetos() {
  const [ref, entrada] = useEntrada('esquerda')

  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="relative overflow-x-clip bg-gradient-to-b from-[#C8DDE6] to-[#DDEBD8] px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <TituloSecao id="titulo-projetos" forte="Projetos" cursiva="Meus" className="ml-[10%] text-5xl md:text-8xl" cursivaClassName="!left-[8%] text-6xl md:text-8xl" />

        <div ref={ref} className={`${entrada} mt-12 overflow-hidden rounded-3xl bg-white shadow-2xl`}>
          <div className="flex gap-2 bg-[#EFEFEF] px-4 py-3" aria-hidden="true">
            {['#EC6A5E', '#F4BF4F', '#61C554'].map((c) => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
          </div>
          <div className="p-5 md:p-8">
            <p className="text-sm text-neutral-400">Ana Beatriz</p>
            <h3 className="font-sans text-2xl font-bold text-neutral-900 md:text-3xl">Recente</h3>
            <ul className="mt-5 grid grid-cols-3 gap-4">
              {projetos.map((p) => (
                <li key={p.slug}>
                  <Link to={`/projetos/${p.slug}`} className="group flex flex-col items-center gap-1 rounded-xl p-2 transition hover:bg-sky-50">
                    <svg viewBox="0 0 64 48" aria-hidden="true" className="w-full max-w-[72px] transition group-hover:-translate-y-1 md:max-w-[120px]">
                      <path fill="#5FB4EC" d="M0 6a4 4 0 0 1 4-4h18l6 6h32a4 4 0 0 1 4 4v32a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" />
                      <path fill="#73C3F5" d="M0 14h64v30a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" />
                    </svg>
                    <span className="text-xs font-semibold text-neutral-900 md:text-base">{p.nome}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
