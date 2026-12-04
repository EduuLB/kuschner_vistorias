import { useState } from 'react'
import { chamarApi, salvarToken } from './api'

function Login({ onEntrar }) {
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function entrar(evento) {
    evento.preventDefault()
    setEnviando(true)
    setErro('')
    try {
      const sessao = await chamarApi('/login', { metodo: 'POST', corpo: { senha } })
      salvarToken(sessao)
      onEntrar(sessao.token)
    } catch (falha) {
      setErro(falha.message)
      setEnviando(false)
    }
  }

  return (
    <form className="admin-login" onSubmit={entrar}>
      <h1>Pedidos de cotação</h1>
      <label className="campo">
        Senha
        <input
          type="password"
          autoComplete="current-password"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          aria-invalid={erro ? 'true' : undefined}
          aria-describedby={erro ? 'erro-login' : undefined}
          required
          autoFocus
        />
      </label>
      {erro && <p id="erro-login" className="erro" role="alert">{erro}</p>}
      <button type="submit" className="botao botao-vermelho" disabled={enviando}>
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )
}

export default Login
