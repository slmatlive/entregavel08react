import { useState } from 'react'
import { normalizar, regioes } from '../dados/estados'
import { useLocalidades } from '../hooks/useLocalidades'
import Retorno from '../components/Retorno'
import Card from '../components/Card'

export default function Estados() {
  const consulta = useLocalidades('estados?orderBy=nome')
  const [busca, setBusca] = useState('')
  const [regiao, setRegiao] = useState('')
  const termo = normalizar(busca)
  const lista = consulta.dados.filter((uf) =>
    (!regiao || uf.regiao.nome === regiao) && normalizar(uf.nome + ' ' + uf.sigla).includes(termo))
  return (
    <section>
      <h1 className="font-serif text-5xl tracking-tight">Estados e Distrito Federal</h1>
      <p className="mb-6 mt-3 text-muted">Escolha uma unidade da Federação para abrir a relação de municípios.</p>
      <div className="mb-6 grid gap-4 rounded-md border border-rule bg-surface p-4 sm:grid-cols-[1.5fr_1fr]">
        <label className="text-sm font-semibold">Nome ou sigla<input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          type="search"
          className="mt-1 block w-full rounded border border-rule bg-paper px-3 py-2.5 text-base font-normal"
          placeholder="Ex.: Maranhão ou MA"
        />
        </label>
        <label className="text-sm font-semibold">Região<select
          value={regiao}
          onChange={(e) => setRegiao(e.target.value)}
          className="mt-1 block w-full rounded border border-rule bg-paper px-3 py-2.5 text-base font-normal"
        >
          <option value="">Todas as regiões</option>{regioes.map((nome) => <option key={nome}>{nome}</option>)}</select>
        </label>
      </div>
      <Retorno consulta={consulta}>{lista.length
      ? <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">{lista.map((uf) => (
        <Card
          key={uf.id}
          sigla={uf.sigla}
          nome={uf.nome}
          regiao={uf.regiao.nome}
        />
))}</div>
      : <p className="rounded bg-soft p-4">Nenhum estado encontrado para essa combinação.</p>}
      </Retorno>
    </section>
  )
}
