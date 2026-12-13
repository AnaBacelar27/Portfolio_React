import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projetos } from '../data/conteudo'
import Lightbox from '../components/Lightbox'

/**
 * Abertura do projeto: tela preta com o logo surgindo.
 * Some sozinha no fim da animação ou com um clique.
 * @param {{ logo: string }} props Caminho do logo do projeto.
 */
function Abertura({ logo }) {
  const [visivel, setVisivel] = useState(true)
  if (!visivel) return null
  const fechar = () => setVisivel(false)

  return (
    <button
      type="button"
      aria-label="Pular abertura"
      onClick={fechar}
      onAnimationEnd={(e) => e.target === e.currentTarget && fechar()}
      className="fixed inset-0 z-50 grid animate-some place-items-center bg-black"
    >
      <img src={logo} alt="" className="w-[60vw] max-w-[420px] animate-logo" />
    </button>
  )
}

/**
 * Página de um projeto (rota `/projetos/:slug`).
 *
 * Lê o projeto em `data/conteudo.js` pelo slug da URL; se não existir, volta para `/`.
 * Mostra a abertura, a descrição, os links para os outros projetos e as peças em grade.
 * Clicar numa peça abre o <Lightbox>; o estado `aberta` guarda o índice da peça aberta
 * (ou `null`), contando todas as peças do projeto em sequência.
 */
export default function Projeto() {
  const { slug } = useParams()
  const projeto = projetos.find((p) => p.slug === slug)
  const [aberta, setAberta] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!projeto) return
    document.title = `${projeto.nome} · Ana Beatriz Bacelar`
    return () => { document.title = 'Meu Portfólio 2026 · Ana Beatriz Bacelar' }
  }, [projeto])

  if (!projeto) return <Navigate to="/" replace />

  const logo = `/img/${slug}/logo.png`
  const pecas = projeto.secoes.flatMap((s) => s.pecas)

  // key={slug}: ao trocar de projeto a página é recriada e a abertura toca de novo.
  return (
    <main key={slug} className={`relative min-h-svh overflow-hidden px-6 py-8 text-white md:px-12 ${projeto.fundo}`}>
      <Abertura logo={logo} />
      <img src={logo} alt="" className="pointer-events-none absolute right-[-8%] top-[8%] w-[55vw] select-none opacity-[.06] grayscale" />

      <div className="relative mx-auto grid max-w-7xl animate-surge gap-10 lg:grid-cols-[300px_1fr]">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <Link to="/" state={{ secao: 'projetos' }} aria-label="Voltar para o portfólio" className="grid h-11 w-11 place-items-center rounded-full border-2 border-white text-xl transition hover:bg-white hover:text-black">
            ←
          </Link>
          <h1 className="mt-6">
            <img src={logo} alt="" className={slug === 'zelo' ? 'w-24' : 'w-64'} />
            <span className="sr-only">{projeto.nome}</span>
          </h1>
          <div className="mt-6 space-y-2 font-sans text-sm leading-relaxed">
            {projeto.descricao.map((p) => <p key={p}>{p}</p>)}
          </div>
          <nav aria-label="Outros projetos" className="mt-8 flex flex-wrap gap-2 font-sans text-sm">
            {projetos.filter((p) => p.slug !== slug).map((p) => (
              <Link key={p.slug} to={`/projetos/${p.slug}`} className="rounded-full border border-white/50 px-4 py-1.5 transition hover:bg-white hover:text-black">
                {p.nome} →
              </Link>
            ))}
          </nav>
        </aside>

        <div className="grid gap-5 md:grid-cols-12">
          {projeto.secoes.map((secao) => (
            <section key={secao.titulo} className={`rounded-3xl p-4 ${secao.area} ${projeto.cartao}`}>
              <h2 className="mb-3 text-center font-sans text-lg font-bold md:text-left">{secao.titulo}</h2>
              <div className={`grid gap-2 ${secao.grade ?? ''}`}>
                {secao.pecas.map((peca) => (
                  <button
                    key={peca.src}
                    type="button"
                    onClick={() => setAberta(pecas.indexOf(peca))}
                    aria-label={`Ampliar: ${peca.alt}`}
                    className="overflow-hidden rounded-xl transition hover:scale-[1.03] hover:shadow-xl"
                  >
                    <img src={peca.src} alt="" loading="lazy" className="w-full" />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <Lightbox pecas={pecas} indice={aberta} setIndice={setAberta} />
    </main>
  )
}
