import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <section>
      <h1 className="font-serif text-4xl">Página não encontrada</h1>
      <p className="my-4 text-muted">Confira o endereço ou escolha um estado no índice.</p>
      <Link className="font-semibold text-accent underline" to="/estados">Ir para estados</Link>
    </section>
  )
}
