import { useEffect, useState } from 'react'

const TOTAL_PAGINAS = 16


const API_URL = import.meta.env.VITE_API_URL || ''

// Usado se a API não responder: as imagens continuam no servidor.
const PAGINAS_PADRAO = Array.from({ length: TOTAL_PAGINAS }, (_, i) => ({
  numero: i + 1,
  imagem: `/laudo/laudo-${String(i + 1).padStart(2, '0')}.jpg`,
  descricao: '',
}))


function Laudo() {
  const [paginas, setPaginas] = useState(PAGINAS_PADRAO)
  const [pdf, setPdf] = useState(`${API_URL}/laudo/laudo-exemplo.pdf`)
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    fetch(`${API_URL}/api/laudo`)
      .then((resposta) => (resposta.ok ? resposta.json() : Promise.reject(resposta.status)))
      .then((dados) => {
        if (dados.paginas?.length) {
          setPaginas(dados.paginas.map(pagina => ({
            ...pagina,
            imagem: `${API_URL}${pagina.imagem}`
          })))
        }
        if (dados.pdf) setPdf(`${API_URL}${dados.pdf}`)
      })
      .catch((erro) => console.warn('Laudo carregado sem a API:', erro))
  }, [])

  // Carrega a próxima página antes do clique.
  useEffect(() => {
    const proxima = paginas[indice + 1]
    if (proxima) new Image().src = proxima.imagem
  }, [indice, paginas])

  const pagina = paginas[indice]
  const total = paginas.length

  return (
    <section id="laudo" className="container secao">
      <div className="secao-titulo">
        <div>
          <h2>Laudo de exemplo</h2>
          <p>{total} páginas. Dados do cliente e do veículo cobertos.</p>
        </div>
        <a className="botao botao-vermelho" href={pdf} download>Baixar PDF</a>
      </div>

      <div className="visualizador">
        <img
          src={pagina.imagem}
          alt={`Laudo de exemplo, página ${pagina.numero} de ${total}${pagina.descricao ? `: ${pagina.descricao}` : ''}`}
          width="1000"
          height="1415"
        />
        <div className="paginacao">
          <button type="button" className="botao botao-contorno" onClick={() => setIndice((atual) => Math.max(0, atual - 1))} disabled={indice === 0} aria-label="Página anterior">←</button>
          <span aria-live="polite">Página {pagina.numero} de {total}</span>
          <button type="button" className="botao botao-contorno" onClick={() => setIndice((atual) => Math.min(total - 1, atual + 1))} disabled={indice === total - 1} aria-label="Próxima página">→</button>
        </div>
      </div>
    </section>
  )
}

export default Laudo
