const FOTOS = [
  { arquivo: '/fotos/pintura.jpg', legenda: 'Medição de pintura', alt: 'Medidor de espessura encostado na lataria do carro' },
  { arquivo: '/fotos/motor.jpg', legenda: 'Motor', alt: 'Compartimento do motor durante a vistoria' },
  { arquivo: '/fotos/interior.jpg', legenda: 'Interior', alt: 'Interior do veículo vistoriado' },
  { arquivo: '/fotos/no-local.jpg', legenda: 'No endereço do cliente', alt: 'Vistoria feita no endereço combinado com o cliente' },
]

function Vistorias() {
  return (
    <section id="vistorias" className="container secao">
      <h2>Vistorias reais</h2>
      <div className="fotos">
        {FOTOS.map((foto) => (
          <figure key={foto.arquivo}>
            <img src={foto.arquivo} alt={foto.alt} loading="lazy" width="900" height="675" />
            <figcaption>{foto.legenda}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Vistorias
