export default function Sobre() {
  return (
    <section className="max-w-3xl">
      <h1 className="font-serif text-5xl tracking-tight">Sobre o atlas</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">O Atlas de bolso reúne um índice das unidades da Federação e os códigos dos municípios brasileiros para consulta e estudo.</p>
      <h2 className="mb-2 mt-8 font-serif text-2xl">De onde vêm os dados?</h2>
      <p>O aplicativo consulta a API de Localidades do IBGE quando você abre as listas. A consulta exige conexão com a internet.</p>
      <a className="mt-3 inline-block font-semibold text-accent underline" href="https://servicodados.ibge.gov.br/api/docs/localidades">Documentação do IBGE</a>
      <h2 className="mb-2 mt-8 font-serif text-2xl">Cartografia</h2>
      <p>O contorno do Brasil foi desenhado a partir da base cartográfica de pequena escala do Natural Earth.</p>
      <a className="mt-3 inline-block text-accent underline" href="https://github.com/johan/world.geo.json">Base cartográfica em GeoJSON</a>
    </section>
  )
}
