import { useState } from 'react'
import { login as LoginApi } from '../services/api'
import { AuthContext } from './authContextState'

function carregarUsuario() {
  const salvo = localStorage.getItem('usuario')

  if (!salvo) return null

  try {
    return JSON.parse(salvo)
  } catch {
    localStorage.removeItem('usuario')
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [usuario, setUsuario] = useState(carregarUsuario)

  async function entrar(email, senha) {
    const resultado = await LoginApi(email, senha)

    if (!resultado?.token || !resultado?.usuario) {
      throw new Error('A API não retornou os dados de autenticação esperados.')
    }

    if (resultado.usuario.perfil !== 'ADMIN') {
      throw new Error('Acesso ao site permitido somente para administradores.')
    }

    localStorage.setItem('token', resultado.token)
    localStorage.setItem('usuario', JSON.stringify(resultado.usuario))
    setToken(resultado.token)
    setUsuario(resultado.usuario)
  }

  function sair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setToken(null)
    setUsuario(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        usuario,
        logado: Boolean(token && usuario),
        entrar,
        sair,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
