const DUVIDAS = [
  { pergunta: 'Quanto custa?', resposta: 'Depende do veículo e do local. Pergunte no WhatsApp.' },
  { pergunta: 'Atende minha cidade?', resposta: 'Navegantes e Itajaí, sim. Outras cidades da região, confirme com o Matheus.' },
  { pergunta: 'Serve para transferência?', resposta: 'Não. A transferência exige a vistoria do DETRAN.' },
  { pergunta: 'Quanto tempo leva?', resposta: '[a confirmar com o Matheus]' },
]

function Duvidas() {
  return (
    <section id="duvidas" className="container container-estreito secao secao-final">
      <h2>Dúvidas</h2>
      <div className="duvidas">
        {DUVIDAS.map((item) => (
          <details key={item.pergunta}>
            <summary>{item.pergunta}</summary>
            <p>{item.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Duvidas
