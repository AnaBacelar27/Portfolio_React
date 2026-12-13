import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projeto from './pages/Projeto'

/**
 * Rotas do site.
 * - `/` → página principal (Home)
 * - `/projetos/:slug` → página de um projeto (oxycamp, seeds ou zelo)
 * - qualquer outra → volta para `/`
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projetos/:slug" element={<Projeto />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
