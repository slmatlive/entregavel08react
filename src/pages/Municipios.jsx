import { useState } from 'react'
import { Link, useParams, useOutletContext } from 'react-router-dom'
import { nomes, normalizar } from '../dados/estados'
import { useLocalidades } from '../hooks/useLocalidades'
import Retorno from '../components/Retorno'
import Button from '../components/Button'
import NaoEncontrada from './NaoEncontrada'

function ListaMunicipios({ sigla }) {
  const consulta = useLocalidades(`estados/${sigla}/municipios?orderBy=nome`)
  const [busca, setBusca] = useState('')
  const { salvos, alternarSalvo } = useOutletContext()
  const salvo = salvos.includes(sigla)
  const lista = consulta.dados.filter((item) => normalizar(item.nome).includes(normalizar(busca)))
  return (
    <section>
      <Link className="text-sm font-semibold text-accent underline" to="/estados">← Todos os estados</Link>
      <div className="mb-2 mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-5xl tracking-tight">{nomes[sigla]}</h1>
        <Button onClick={() => alternarSalvo(sigla)} aria-pressed={salvo}>{salvo ? 'Remover dos salvos' : 'Salvar estado'}</Button>
      </div>
      <p className="mb-5 text-muted">Municípios e códigos de identificação do IBGE.</p>
      <label className="mb-5 block max-w-lg text-sm font-semibold">Buscar município<input
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="mt-1 w-full rounded border border-rule bg-surface px-3 py-2.5 text-base font-normal"
      />
      </label>
      <Retorno consulta={consulta}>{lista.length ? <ul className="grid max-w-4xl gap-x-8 sm:grid-cols-2">
        {lista.map((item) => (
          <li key={item.id} className="flex items-baseline justify-between gap-3 border-t border-rule py-2.5">
            <span>{item.nome}</span>
            <span aria-label={`Código IBGE ${item.id}`} className="text-sm tabular-nums text-muted">{item.id}</span>
          </li>
))}
      </ul> : <p className="rounded bg-soft p-4">Nenhum município encontrado.</p>}</Retorno>
    </section>
  )
}
export default function Municipios() {
  const sigla = useParams().sigla.toUpperCase()
  return Object.hasOwn(nomes, sigla) ? <ListaMunicipios key={sigla} sigla={sigla} /> : <NaoEncontrada />
}
