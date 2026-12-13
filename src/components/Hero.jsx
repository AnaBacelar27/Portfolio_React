import { useRef } from 'react'
import Menu from './Menu'
import Estrela from './Estrela'

// Cada camada da foto se desloca com o mouse numa intensidade diferente (efeito de profundidade).
const camada = (forca) => ({ translate: `calc(var(--x, 0) * ${forca}px) calc(var(--y, 0) * ${forca}px)` })
// Atraso da entrada de cada estrela; o segundo valor é o do giro contínuo.
const atraso = (s) => ({ animationDelay: `${s}s, ${s + 1}s` })

/**
 * Primeira dobra: menu, título "MEU Portfolio 2026" e a foto animada.
 *
 * Animações:
 * - entrada: o título chega da esquerda e a foto da direita; a mancha cresce,
 *   a foto sobe de trás dela e as estrelas giram até o lugar (tailwind.config.js);
 * - profundidade: ao mover o mouse, cada camada se desloca numa intensidade
 *   diferente (`camada(forca)`), usando as variáveis CSS --x e --y.
 */
export default function Hero() {
  const fotoRef = useRef(null)

  // Atualiza variáveis CSS direto no elemento (sem setState, então sem re-render a cada movimento).
  const acompanharMouse = (e) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    fotoRef.current.style.setProperty('--x', e.clientX / innerWidth - 0.5)
    fotoRef.current.style.setProperty('--y', e.clientY / innerHeight - 0.5)
  }

  return (
    <header id="intro" onMouseMove={acompanharMouse} className="ceu-nuvens relative min-h-[640px] overflow-hidden md:h-[100svh] md:max-h-[900px]">
      <Menu />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pb-10 pt-32 md:flex-row md:items-center md:justify-start md:pt-0">
        <h1 className="relative z-20 animate-da-esquerda select-none">
          <span className="block font-display text-[22vw] leading-[.8] text-cafe md:text-[11vw] xl:text-[170px]">MEU</span>
          <span className="block -mt-[5vw] pl-[12vw] font-script text-[17vw] leading-none text-broto md:-mt-[3vw] md:pl-[7vw] md:text-[9vw] xl:-mt-12 xl:pl-28 xl:text-[140px]">
            Portfolio
          </span>
          <span className="-mt-[5vw] block pl-[38vw] font-serif text-[14vw] leading-none text-cafe md:-mt-[3vw] md:pl-[20vw] md:text-[7vw] xl:-mt-12 xl:pl-[290px] xl:text-[110px]">
            2026
          </span>
        </h1>

        {/* Foto sobre a mancha marrom: a mancha cresce, a foto sobe de trás dela e as estrelas giram até o lugar */}
        <div ref={fotoRef} className="animate-da-direita relative mx-auto mt-10 aspect-[4/5] w-[78vw] max-w-[460px] md:absolute md:bottom-0 md:right-0 md:z-10 md:mt-0 md:w-[40vw] md:max-w-[580px]">
          <div className="camada absolute inset-[8%_4%_0_12%]" style={camada(-12)}>
            <div className="h-full w-full animate-mancha rounded-[45%_55%_10%_40%/40%_45%_0_30%] bg-[#7B5B3C]" />
          </div>
          <div className="camada absolute inset-0 overflow-hidden" style={camada(10)}>
            <img src="/img/ana-hero.png" alt="Foto de Ana Beatriz de braços cruzados" className="h-full w-full animate-emerge object-contain object-bottom" />
          </div>
          <Estrela className="camada absolute -right-2 top-[18%] w-[38%] animate-estrela text-broto" style={{ ...camada(35), ...atraso(0.9) }} />
          <Estrela className="camada absolute bottom-[14%] left-0 w-[24%] animate-estrela text-broto" style={{ ...camada(25), ...atraso(1.1) }} />
          <div className="absolute -bottom-6 -right-10 h-[28%] w-[34%] animate-mancha rounded-full bg-musgo [animation-delay:.6s]" />
          <Estrela className="camada absolute -bottom-2 -right-2 w-[20%] animate-estrela text-broto" style={{ ...camada(45), ...atraso(1.3) }} />
        </div>
      </div>
    </header>
  )
}
