import { useEffect, useState } from 'react'
import Logo from '../components/Logo'
import Login from './Login'
import Pedidos from './Pedidos'
import { apagarToken, lerToken } from './api'
import '../App.css'
import './Admin.css'

function Admin() {
  const [token, setToken] = useState(lerToken)

  useEffect(() => {
    document.title = 'Pedidos | Kurschner Vistorias'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  function sair() {
    apagarToken()
    setToken(null)
  }

  return (
    <>
      <header className="cabecalho">
        <div className="container cabecalho-conteudo admin-cabecalho">
          <Logo href="/" />
          {token && (
            <button type="button" className="botao botao-claro botao-pequeno" onClick={sair}>Sair</button>
          )}
        </div>
      </header>
      <main className="container admin">
        {token ? <Pedidos token={token} onSessaoExpirada={sair} /> : <Login onEntrar={setToken} />}
      </main>
    </>
  )
}

export default Admin
