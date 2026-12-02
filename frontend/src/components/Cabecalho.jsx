import { linkWhatsApp } from '../config'
import Logo from './Logo'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <Logo />
        <nav className="menu" aria-label="Seções">
          <ul>
            <li><a href="#vistorias">Vistorias</a></li>
            <li><a href="#laudo">Laudo</a></li>
            <li><a href="#duvidas">Dúvidas</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        <a className="botao botao-verde botao-pequeno" href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </header>
  )
}

export default Cabecalho
