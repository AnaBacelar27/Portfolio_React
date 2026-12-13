import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import QuemSou from '../components/QuemSou'
import Skills from '../components/Skills'
import Projetos from '../components/Projetos'
import Cta from '../components/Cta'

/**
 * Página principal: junta as seções na ordem do protótipo.
 * Ao voltar de um projeto, recebe `state.secao` pelo React Router e rola até ela.
 */
export default function Home() {
  const { state } = useLocation()

  useEffect(() => {
    const alvo = state?.secao
    if (alvo) document.getElementById(alvo)?.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo(0, 0)
  }, [state])

  return (
    <main>
      <Hero />
      <QuemSou />
      <Skills />
      <Projetos />
      <Cta />
    </main>
  )
}
