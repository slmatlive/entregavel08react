import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useSalvos } from '../hooks/useSalvos'

export default function Layout() {
  const favoritos = useSalvos()
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#conteudo" className="sr-only focus:not-sr-only">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" className="mx-auto w-full max-w-6xl flex-1 px-5 py-6 sm:px-9 sm:py-9">
        <Outlet context={favoritos} />
      </main>
      <Footer />
    </div>
  )
}
