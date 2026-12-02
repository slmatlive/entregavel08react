import { Link, NavLink } from 'react-router-dom'
import { useTema } from '../contexts/ThemeContext'
import Button from './Button'

function classeLink({ isActive }) {
  return isActive ? 'border-b-2 border-accent py-1.5 font-semibold text-ink' : 'border-b-2 border-transparent py-1.5 text-muted hover:text-ink'
}
export default function Header() {
  const { tema, alternar } = useTema()
  return (
    <header className="border-y border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-4 sm:px-9">
        <Link to="/" className="font-serif text-2xl font-bold tracking-tight">Atlas de bolso</Link>
        <nav aria-label="Principal" className="order-3 flex w-full flex-wrap items-center gap-x-5 text-sm sm:order-none sm:w-auto">
          <NavLink
            to="/"
            end
            className={classeLink}
          >Início</NavLink>
          <NavLink to="/estados" className={classeLink}>Estados</NavLink>
          <NavLink to="/salvos" className={classeLink}>Salvos</NavLink>
          <NavLink to="/sobre" className={classeLink}>Sobre</NavLink>
        </nav>
        <Button onClick={alternar} aria-label={`Ativar tema ${tema === 'claro' ? 'escuro' : 'claro'}`}>{tema === 'claro' ? 'Tema escuro' : 'Tema claro'}</Button>
      </div>
    </header>
  )
}
