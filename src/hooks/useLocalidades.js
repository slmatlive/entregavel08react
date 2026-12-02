import { useEffect, useState } from 'react'
import { buscarLocalidades } from '../services/api'

export function useLocalidades(caminho) {
  const [resultado, setResultado] = useState(null)
  const [tentativa, setTentativa] = useState(0)
  useEffect(() => {
    const controle = new AbortController()
    async function carregar() {
      try {
        const dados = await buscarLocalidades(caminho, controle.signal)
        if (!controle.signal.aborted) setResultado({ caminho, tentativa, dados, erro: '' })
      } catch (falha) {
        if (!controle.signal.aborted) setResultado({ caminho, tentativa, dados: [], erro: falha instanceof TypeError ? 'Não foi possível acessar o IBGE. Verifique sua conexão.' : falha.message })
      }
    }
    carregar()
    return () => controle.abort()
  }, [caminho, tentativa])
  const carregando = resultado?.caminho !== caminho || resultado?.tentativa !== tentativa
  return {
    carregando, dados: carregando ? [] : resultado.dados, erro: carregando ? '' : resultado.erro,
    repetir: () => setTentativa((n) => n + 1),
  }
}
