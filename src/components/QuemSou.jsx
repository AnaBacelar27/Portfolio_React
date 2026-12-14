import JanelaPaint from './JanelaPaint.jsx'
import CursorPixel from './CursorPixel.jsx'

// Seção "Quem eu sou": colagem de fotos (chega da esquerda), título (chega da
// direita), janela do Paint com a bio e o cursor flutuante.
// Fica acima da seção de skills (z-20) para a janela poder passar por cima dela.
function QuemSou() {
  return (
    <section id="quem-sou" aria-labelledby="titulo-quem-sou" className="pautado relative z-20 overflow-x-clip px-6 py-20 md:pb-0">
      <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-[1fr_1.2fr]">
        {/* Colagem de fotos */}
        <div className="relative mx-auto h-[460px] w-full max-w-[520px] entra-esquerda md:h-[640px]">
          <img src="/img/cabine.jpg" alt="Tira de fotos de cabine de Ana Beatriz" loading="lazy" className="absolute top-0 left-0 z-10 w-[38%] -rotate-6 shadow-lg" />
          <img src="/img/macbook.png" alt="" loading="lazy" className="absolute top-[6%] right-0 w-[62%]" />
          <img src="/img/ana-crianca.png" alt="Ana Beatriz criança andando de bicicleta" loading="lazy" className="absolute bottom-0 left-[22%] z-20 w-[62%]" />
        </div>

        <div className="relative flex flex-col items-center gap-10 md:items-start">
          <h2 id="titulo-quem-sou" className="relative self-end font-display text-6xl leading-[.85] text-broto drop-shadow-xs entra-direita md:mr-10 md:text-8xl">
            QUEM<br />SOU
            <span aria-hidden="true" className="absolute top-[18%] left-[-18%] font-script text-7xl font-normal text-cafe md:text-9xl">Eu</span>
            <span className="sr-only">Quem eu sou</span>
          </h2>
          <JanelaPaint />
          <CursorPixel className="pointer-events-none absolute top-1/2 -right-2 hidden w-14 animate-flutua md:block" />
        </div>
      </div>
    </section>
  )
}

export default QuemSou
