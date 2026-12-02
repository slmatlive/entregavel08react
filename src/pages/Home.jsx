import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { nomes } from '../dados/estados'

export default function Home() {
  return (
    <>
      <section className="overflow-hidden rounded-lg border border-rule bg-surface md:grid md:grid-cols-[1fr_0.88fr]">
        <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-10 sm:py-12">
          <h1 className="font-serif text-5xl leading-none tracking-tight sm:text-7xl">O Brasil por estado</h1>
          <p className="mt-4 max-w-md leading-relaxed text-muted sm:text-lg">Explore as unidades da Federação e consulte os municípios e seus códigos oficiais na base do IBGE.</p>
          <Link to="/estados" className="mt-6 inline-flex items-center gap-3 rounded bg-ink px-5 py-3 font-semibold text-paper">Explorar estados <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="flex items-center justify-center bg-[#214638]">
          <img
            src="/mapa-brasil.png"
            width="760"
            height="550"
            alt="Contorno do Brasil com a linha do Equador e o Trópico de Capricórnio."
            className="block h-auto max-h-72 w-full object-contain md:max-h-96"
          />
        </div>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 font-serif text-3xl tracking-tight">Acesso rápido</h2>
        <div className="grid gap-x-6 md:grid-cols-3">{[['MA','Nordeste'],['PA','Norte'],['MG','Sudeste']].map(([sigla, regiao]) => (
          <Card
            key={sigla}
            sigla={sigla}
            nome={nomes[sigla]}
            regiao={regiao}
          />
))}</div>
      </section>
    </>
  )
}
