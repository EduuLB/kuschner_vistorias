import { useEffect, useState } from 'react'
import { chamarApi } from './api'

const FILTROS = [
  { valor: 'novo', rotulo: 'Novos', vazio: 'Nenhum pedido novo.' },
  { valor: 'respondido', rotulo: 'Respondidos', vazio: 'Nenhum pedido respondido.' },
  { valor: 'fechado', rotulo: 'Fechados', vazio: 'Nenhum pedido fechado.' },
  { valor: '', rotulo: 'Todos', vazio: 'Nenhum pedido ainda.' },
]

const SITUACOES = [
  { valor: 'novo', rotulo: 'Novo' },
  { valor: 'respondido', rotulo: 'Respondido' },
  { valor: 'fechado', rotulo: 'Fechado' },
]

const FORMATO_DATA = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

function formatarTelefone(telefone) {
  const partes = telefone.match(/^(\d{2})(\d{4,5})(\d{4})$/)
  return partes ? `(${partes[1]}) ${partes[2]}-${partes[3]}` : telefone
}

function linkWhatsAppCliente({ telefone, nome, modelo }) {
  const primeiroNome = nome.split(' ')[0]
  const texto = `Olá, ${primeiroNome}! Aqui é o Matheus, da Kurschner Vistorias. Vi seu pedido de vistoria do ${modelo}.`
  return `https://wa.me/55${telefone}?text=${encodeURIComponent(texto)}`
}

function Pedidos({ token, onSessaoExpirada }) {
  const [filtro, setFiltro] = useState('novo')
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [salvando, setSalvando] = useState(null)

  useEffect(() => {
    let ativo = true
    chamarApi(`/cotacoes${filtro ? `?status=${filtro}` : ''}`, { token })
      .then((resposta) => {
        if (!ativo) return
        setDados(resposta)
        setErro('')
      })
      .catch((falha) => {
        if (!ativo) return
        if (falha.status === 401) onSessaoExpirada()
        else setErro(falha.message)
      })
    return () => {
      ativo = false
    }
  }, [filtro, recarga, token, onSessaoExpirada])

  // Ao voltar para a aba (ou desbloquear o celular), busca pedidos novos.
  useEffect(() => {
    function aoVoltar() {
      if (document.visibilityState === 'visible') setRecarga((n) => n + 1)
    }
    document.addEventListener('visibilitychange', aoVoltar)
    return () => document.removeEventListener('visibilitychange', aoVoltar)
  }, [])

  async function mudarSituacao(id, status) {
    setSalvando(id)
    try {
      await chamarApi(`/cotacoes/${id}`, { token, metodo: 'PATCH', corpo: { status } })
      setRecarga((n) => n + 1)
    } catch (falha) {
      if (falha.status === 401) onSessaoExpirada()
      else setErro(falha.message)
    } finally {
      setSalvando(null)
    }
  }

  const filtroAtual = FILTROS.find((item) => item.valor === filtro)
  const contagem = dados?.contagem
  const total = contagem ? Object.values(contagem).reduce((soma, n) => soma + n, 0) : null

  return (
    <section className="admin-pedidos">
      <div className="admin-titulo">
        <h1>Pedidos de cotação</h1>
        <button type="button" className="botao botao-contorno botao-pequeno" onClick={() => setRecarga((n) => n + 1)}>
          Atualizar
        </button>
      </div>

      <div className="alternador admin-filtros" role="group" aria-label="Filtrar pedidos">
        {FILTROS.map((item) => {
          const quantidade = item.valor ? contagem?.[item.valor] : total
          return (
            <button key={item.rotulo} type="button" aria-pressed={filtro === item.valor} onClick={() => setFiltro(item.valor)}>
              {item.rotulo}
              {quantidade != null && <span className="admin-quantidade">{quantidade}</span>}
            </button>
          )
        })}
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}

      {dados === null && !erro && <p className="aviso">Carregando…</p>}

      {dados?.cotacoes.length === 0 && <p className="aviso admin-vazio">{filtroAtual.vazio}</p>}

      {dados?.cotacoes.length > 0 && (
        <ul className="admin-lista">
          {dados.cotacoes.map((cotacao) => (
            <li key={cotacao.id} className={`pedido pedido-${cotacao.status}`}>
              <div className="pedido-topo">
                <strong>{cotacao.nome}</strong>
                <span className="pedido-tipo">{cotacao.tipo === 'completa' ? 'Completa' : 'Rápida'}</span>
              </div>
              <p className="pedido-veiculo">
                {cotacao.modelo}
                {cotacao.ano && ` ${cotacao.ano}`}
                {cotacao.cidade && ` · ${cotacao.cidade}`}
              </p>
              <p className="pedido-meta">
                <time dateTime={cotacao.criado_em}>{FORMATO_DATA.format(new Date(cotacao.criado_em))}</time>
                {' · '}
                {formatarTelefone(cotacao.telefone)}
              </p>
              <div className="pedido-acoes">
                <a className="botao botao-verde botao-pequeno" href={linkWhatsAppCliente(cotacao)} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a className="botao botao-contorno botao-pequeno" href={`tel:+55${cotacao.telefone}`}>Ligar</a>
                <select
                  className="pedido-situacao"
                  value={cotacao.status}
                  onChange={(evento) => mudarSituacao(cotacao.id, evento.target.value)}
                  disabled={salvando === cotacao.id}
                  aria-label={`Situação do pedido de ${cotacao.nome}`}
                >
                  {SITUACOES.map((situacao) => (
                    <option key={situacao.valor} value={situacao.valor}>{situacao.rotulo}</option>
                  ))}
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}

      {dados?.cotacoes.length === 200 && <p className="aviso">Mostrando os 200 mais recentes.</p>}
    </section>
  )
}

export default Pedidos
