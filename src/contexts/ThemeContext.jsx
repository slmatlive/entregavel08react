import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
const chave = 'atlas-atividade-08-tema'
function temaInicial() {
  try { return localStorage.getItem(chave) === 'escuro' ? 'escuro' : 'claro' }
  catch { return 'claro' }
}
export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try { localStorage.setItem(chave, tema) } catch { /* A preferência continua ativa nesta sessão. */ }
  }, [tema])
  function alternar() { setTema((anterior) => anterior === 'claro' ? 'escuro' : 'claro') }
  return <ThemeContext.Provider value={{ tema, alternar }}>{children}</ThemeContext.Provider>
}
export function useTema() { return useContext(ThemeContext) }
