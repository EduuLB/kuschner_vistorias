import { CONTATO, linkWhatsApp } from '../config'

const ANO_ATUAL = new Date().getFullYear()

function Rodape() {
  return (
    <footer id="contato" className="rodape">
      <div className="container">
        <div className="rodape-contato">
          <h2>Fale com o Matheus</h2>
          <div className="rodape-botoes">
            <a className="botao botao-verde" href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="botao botao-claro" href={CONTATO.telefoneLink}>{CONTATO.telefone}</a>
            <a className="botao botao-claro" href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
          </div>
        </div>
        <div className="rodape-final">
          <details>
            <summary>Privacidade</summary>
            <p>
              Quando você pede uma cotação, guardamos nome, telefone e veículo para o Matheus responder.
              A conversa continua no WhatsApp. Para pedir a exclusão dos seus dados: {CONTATO.email}.
            </p>
          </details>
          <a href={CONTATO.avaliacoes} target="_blank" rel="noopener noreferrer">Avaliações no Google</a>
          <span>© {ANO_ATUAL} Kurschner Vistorias Cautelares</span>
        </div>
      </div>
    </footer>
  )
}

export default Rodape
