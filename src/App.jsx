import { useState } from 'react'
import Home from './pages/Home.jsx'
import Projeto from './pages/Projeto.jsx'

// O site tem duas telas: a página principal e a página de um projeto.
// O estado projetoAberto guarda o projeto que está na tela (null = página principal).
// As funções abrirProjeto e voltar descem por props: o filho avisa, o App decide.
function App() {
  const [projetoAberto, setProjetoAberto] = useState(null)

  function abrirProjeto(projeto) {
    setProjetoAberto(projeto)
    document.title = `${projeto.nome} · Ana Beatriz Bacelar`
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function voltar() {
    setProjetoAberto(null)
    document.title = 'Meu Portfólio 2026 · Ana Beatriz Bacelar'
    // espera a página principal ser desenhada e rola até a seção de projetos
    setTimeout(() => {
      document.getElementById('projetos').scrollIntoView({ behavior: 'instant' })
    })
  }

  // key: ao trocar de projeto, o React recria a página (e a abertura toca de novo)
  return projetoAberto ? (
    <Projeto key={projetoAberto.slug} projeto={projetoAberto} aoAbrirProjeto={abrirProjeto} aoVoltar={voltar} />
  ) : (
    <Home aoAbrirProjeto={abrirProjeto} />
  )
}

export default App
