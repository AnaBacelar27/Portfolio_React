import Hero from '../components/Hero.jsx'
import QuemSou from '../components/QuemSou.jsx'
import Skills from '../components/Skills.jsx'
import Projetos from '../components/Projetos.jsx'
import Cta from '../components/Cta.jsx'

// Página principal: junta as seções na ordem do protótipo.
// Sem estado: só repassa para Projetos a função que abre um projeto.
function Home({ aoAbrirProjeto }) {
  return (
    <main>
      <Hero />
      <QuemSou />
      <Skills />
      <Projetos aoAbrirProjeto={aoAbrirProjeto} />
      <Cta />
    </main>
  )
}

export default Home
