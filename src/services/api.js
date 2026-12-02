const base = 'https://servicodados.ibge.gov.br/api/v1/localidades'

export async function buscarLocalidades(caminho, signal) {
  const resposta = await fetch(`${base}/${caminho}`, { signal })
  if (!resposta.ok) throw new Error(`O serviço do IBGE respondeu com o código ${resposta.status}.`)
  const dados = await resposta.json()
  if (!Array.isArray(dados)) throw new Error('O serviço retornou dados em um formato inesperado.')
  return dados
}
