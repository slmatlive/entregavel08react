import { Link } from 'react-router-dom'

export default function Card({ sigla, nome, regiao }) {
  return (
    <Link to={`/estados/${sigla}`} className="group flex min-h-20 items-center gap-4 border-t border-rule px-1 py-4 hover:bg-soft">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-rule bg-soft text-sm font-bold tracking-wide text-accent">{sigla}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-serif text-2xl leading-tight">{nome}</span>{regiao && <span className="text-sm text-muted">{regiao}</span>}</span>
      <span aria-hidden="true" className="mr-2 text-xl text-accent group-hover:translate-x-0.5">→</span>
    </Link>
  )
}
