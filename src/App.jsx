import { Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Estados from './pages/Estados'
import Municipios from './pages/Municipios'
import Sobre from './pages/Sobre'
import NaoEncontrada from './pages/NaoEncontrada'
import Salvos from './pages/Salvos'

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="estados" element={<Estados />} />
          <Route path="estados/:sigla" element={<Municipios />} />
          <Route path="salvos" element={<Salvos />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </ThemeProvider>
  )
}
