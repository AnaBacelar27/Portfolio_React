import { useEffect, useRef, useState } from 'react'

const animacoes = { esquerda: 'animate-da-esquerda', direita: 'animate-da-direita', baixo: 'animate-de-baixo' }

/**
 * Animação de entrada ao rolar a página.
 *
 * O elemento fica invisível até aparecer na tela e então chega deslizando do lado
 * em que está: quem fica à esquerda vem da esquerda, quem fica à direita vem da
 * direita e o que é centralizado sobe de baixo. Acontece uma vez só.
 *
 * @param {'esquerda' | 'direita' | 'baixo'} [lado='esquerda'] De onde o elemento chega.
 * @param {number} [threshold=0.3] Quanto do elemento (0 a 1) precisa estar visível para começar.
 * @returns {[import('react').RefObject<HTMLElement>, string]} A ref para colocar no elemento
 *   e a classe a aplicar nele (`opacity-0` antes de aparecer, depois a animação).
 *
 * @example
 * const [ref, entrada] = useEntrada('direita')
 * return <div ref={ref} className={`${entrada} ...`} />
 */
export default function useEntrada(lado = 'esquerda', threshold = 0.3) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(([item]) => {
      if (item.isIntersecting) {
        setVisivel(true)
        observador.disconnect() // já apareceu: não precisa mais observar
      }
    }, { threshold })
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [threshold])

  return [ref, visivel ? animacoes[lado] : 'opacity-0']
}
