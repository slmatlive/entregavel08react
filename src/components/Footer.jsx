export default function Footer() {
  return (
    <footer className="mt-auto border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-4 text-sm text-muted sm:px-9">
        <span>Atlas de bolso</span>
        <a className="underline underline-offset-4" href="https://servicodados.ibge.gov.br/api/docs/localidades">Dados de localidades do IBGE</a>
      </div>
    </footer>
  )
}
