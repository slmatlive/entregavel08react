import { useEffect, useState } from 'react'
import { nomes } from '../dados/estados'

const chave = 'atlas-atividade-08-salvos'
function lerSalvos() {
  try {
    const lista = JSON.parse(localStorage.getItem(chave) || '[]')
    return Array.isArray(lista) ? [...new Set(lista.filter((sigla) => typeof sigla === 'string' && Object.hasOwn(nomes, sigla)))] : []
  } catch { return [] }
}
export function useSalvos() {
  const [salvos, setSalvos] = useState(lerSalvos)
  useEffect(() => {
    try { localStorage.setItem(chave, JSON.stringify(salvos)) } catch { /* As escolhas continuam disponíveis nesta sessão. */ }
  }, [salvos])
  function alternarSalvo(sigla) {
    setSalvos((anteriores) => anteriores.includes(sigla) ? anteriores.filter((uf) => uf !== sigla) : [...anteriores, sigla])
  }
  return { salvos, alternarSalvo }
}
