import { useState } from 'react'
import { projetos } from '../data/conteudo.js'
import Abertura from '../components/Abertura.jsx'
import Lightbox from '../components/Lightbox.jsx'

// Página de um projeto: abertura com o logo, descrição, links para os outros
// projetos e as peças em grade. O estado aberta guarda o número da peça
// ampliada no Lightbox (null = nenhuma).
function Projeto({ projeto, aoAbrirProjeto, aoVoltar }) {
  const [aberta, setAberta] = useState(null)

  const logo = `/img/${projeto.slug}/logo.png`
  const pecas = projeto.secoes.flatMap((secao) => secao.pecas)
  const outros = projetos.filter((p) => p.slug !== projeto.slug)

  function abrirPeca(numero) {
    setAberta(numero)
    document.body.style.overflow = 'hidden' // trava a rolagem da página por trás
  }

  function fecharPeca() {
    setAberta(null)
    document.body.style.overflow = ''
  }

  // anda para a peça anterior (-1) ou a próxima (1), dando a volta na lista
  function mudarPeca(passo) {
    setAberta((aberta + passo + pecas.length) % pecas.length)
  }

  return (
    <main className={`relative min-h-svh overflow-hidden px-6 py-8 text-white md:px-12 ${projeto.fundo}`}>
      <Abertura logo={logo} />
      <img src={logo} alt="" className="pointer-events-none absolute top-[8%] right-[-8%] w-[55vw] opacity-[.06] grayscale select-none" />

      <div className="relative mx-auto grid max-w-7xl animate-surge gap-10 lg:grid-cols-[300px_1fr]">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <button type="button" onClick={aoVoltar} aria-label="Voltar para o portfólio" className="grid h-11 w-11 place-items-center rounded-full border-2 border-white text-xl transition hover:bg-white hover:text-black">
            ←
          </button>
          <h1 className="mt-6">
            <img src={logo} alt="" className={projeto.slug === 'zelo' ? 'w-24' : 'w-64'} />
            <span className="sr-only">{projeto.nome}</span>
          </h1>
          <div className="mt-6 space-y-2 font-sans text-sm leading-relaxed">
            {projeto.descricao.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
          <nav aria-label="Outros projetos" className="mt-8 flex flex-wrap gap-2 font-sans text-sm">
            {outros.map((p) => (
              <button key={p.slug} type="button" onClick={() => aoAbrirProjeto(p)} className="rounded-full border border-white/50 px-4 py-1.5 transition hover:bg-white hover:text-black">
                {p.nome} →
              </button>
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
                    onClick={() => abrirPeca(pecas.indexOf(peca))}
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

      <Lightbox pecas={pecas} numero={aberta} aoFechar={fecharPeca} aoMudar={mudarPeca} />
    </main>
  )
}

export default Projeto
