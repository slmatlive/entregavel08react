import Button from './Button'

export default function Retorno({ consulta, children }) {
  if (consulta.carregando) return <p role="status" className="rounded-md bg-soft p-5">Consultando o IBGE…</p>
  if (consulta.erro) return (
    <div role="alert" className="space-y-3 rounded-md border border-rule bg-surface p-5">
      <p>{consulta.erro}</p>
      <Button onClick={consulta.repetir}>Tentar novamente</Button>
    </div>
  )
  return children
}
