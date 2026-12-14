import { useState } from 'react'
import Menu from './Menu.jsx'
import Estrela from './Estrela.jsx'

// Primeira dobra: menu, título "MEU Portfolio 2026" e a foto animada.
// Entrada: o título chega da esquerda e a foto da direita; a mancha cresce,
// a foto sobe de trás dela e as estrelas giram até o lugar.
// Profundidade: o estado mouse guarda onde o mouse está (de -0.5 a 0.5) e cada
// camada da foto anda uma quantidade diferente (forca) na direção dele.
function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  function acompanharMouse(e) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setMouse({
      x: e.clientX / window.innerWidth - 0.5,
      y: e.clientY / window.innerHeight - 0.5,
    })
  }

  // estilo de uma camada: quanto maior a força, mais ela se mexe
  function camada(forca) {
    return { translate: `${mouse.x * forca}px ${mouse.y * forca}px` }
  }

  // atraso da entrada de cada estrela; o segundo valor é o do giro contínuo
  function atraso(segundos) {
    return { animationDelay: `${segundos}s, ${segundos + 1}s` }
  }

  return (
    <header id="intro" onMouseMove={acompanharMouse} className="ceu-nuvens relative min-h-[640px] overflow-hidden md:h-[100svh] md:max-h-[900px]">
      <Menu />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-32 pb-10 md:flex-row md:items-center md:justify-start md:pt-0">
        <h1 className="relative z-20 animate-da-esquerda select-none">
          <span className="block font-display text-[22vw] leading-[.8] text-cafe md:text-[11vw] xl:text-[170px]">MEU</span>
          <span className="-mt-[5vw] block pl-[12vw] font-script text-[17vw] leading-none text-broto md:-mt-[3vw] md:pl-[7vw] md:text-[9vw] xl:-mt-12 xl:pl-28 xl:text-[140px]">
            Portfolio
          </span>
          <span className="-mt-[5vw] block pl-[38vw] font-serif text-[14vw] leading-none text-cafe md:-mt-[3vw] md:pl-[20vw] md:text-[7vw] xl:-mt-12 xl:pl-[290px] xl:text-[110px]">
            2026
          </span>
        </h1>

        {/* Foto sobre a mancha marrom, com as estrelas por cima */}
        <div className="relative mx-auto mt-10 aspect-[4/5] w-[78vw] max-w-[460px] animate-da-direita md:absolute md:right-0 md:bottom-0 md:z-10 md:mt-0 md:w-[40vw] md:max-w-[580px]">
          <div className="camada absolute inset-[8%_4%_0_12%]" style={camada(-12)}>
            <div className="h-full w-full animate-mancha rounded-[45%_55%_10%_40%/40%_45%_0_30%] bg-[#7B5B3C]" />
          </div>
          <div className="camada absolute inset-0 overflow-hidden" style={camada(10)}>
            <img src="/img/ana-hero.png" alt="Foto de Ana Beatriz de braços cruzados" className="h-full w-full animate-emerge object-contain object-bottom" />
          </div>
          <Estrela className="camada absolute top-[18%] -right-2 w-[38%] animate-estrela text-broto" style={{ ...camada(35), ...atraso(0.9) }} />
          <Estrela className="camada absolute bottom-[14%] left-0 w-[24%] animate-estrela text-broto" style={{ ...camada(25), ...atraso(1.1) }} />
          <div className="absolute -right-10 -bottom-6 h-[28%] w-[34%] animate-mancha rounded-full bg-musgo [animation-delay:.6s]" />
          <Estrela className="camada absolute -right-2 -bottom-2 w-[20%] animate-estrela text-broto" style={{ ...camada(45), ...atraso(1.3) }} />
        </div>
      </div>
    </header>
  )
}

export default Hero
