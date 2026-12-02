import FormCotacao from './FormCotacao'

function Topo() {
  return (
    <section id="topo" className="topo">
      <div className="container topo-conteudo">
        <div className="topo-texto">
          <p className="topo-regiao">Navegantes, Itajaí e região</p>
          <h1>Vistoria cautelar onde o carro estiver.</h1>
          <p className="topo-sub">Antes de comprar, o Matheus vai até o veículo e entrega um laudo com fotos.</p>
          <p className="topo-nota">Não substitui a vistoria do DETRAN para transferência.</p>
        </div>
        <FormCotacao />
      </div>
    </section>
  )
}

export default Topo
