import { Link, useOutletContext } from 'react-router-dom'
import Card from '../components/Card'
import { nomes } from '../dados/estados'

export default function Salvos() {
  const { salvos } = useOutletContext()
  return (
    <section>
      <h1 className="font-serif text-5xl tracking-tight">Estados salvos</h1>
      {salvos.length ? <div className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">{salvos.map((sigla) => (
        <Card
          key={sigla}
          sigla={sigla}
          nome={nomes[sigla]}
        />
))}</div>
      : <div className="mt-5 max-w-xl rounded-md border border-rule bg-surface p-5">
        <p>Abra um estado e selecione “Salvar estado” para encontrá-lo aqui.</p>
        <Link className="mt-3 inline-block text-accent underline" to="/estados">Escolher um estado</Link>
      </div>}
    </section>
  )
}
