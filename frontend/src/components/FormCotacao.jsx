import { useState } from 'react'
import { linkWhatsApp } from '../config'
import IconeWhatsApp from './IconeWhatsApp'

const VAZIO = { nome: '', modelo: '', telefone: '', ano: '', cidade: '' }
const ORDEM_CAMPOS = ['nome', 'modelo', 'telefone', 'ano']

// Mesmas regras do backend (backend/services/cotacaoService.js).
function validar(tipo, dados) {
  const erros = {}
  if (dados.nome.trim().length < 2) erros.nome = 'Informe seu nome.'
  if (dados.modelo.trim().length < 2) erros.modelo = 'Informe o veículo.'
  const digitos = dados.telefone.replace(/\D/g, '')
  if (digitos.length < 10 || digitos.length > 11) erros.telefone = 'Use DDD + número.'
  if (tipo === 'completa' && dados.ano.trim()) {
    const ano = Number(dados.ano)
    if (!Number.isInteger(ano) || ano < 1950 || ano > new Date().getFullYear() + 1) erros.ano = 'Ano inválido.'
  }
  return erros
}

function montarMensagem(tipo, dados) {
  const linhas = [
    'Olá, Matheus! Vim pelo site e quero uma cotação de vistoria cautelar.',
    '',
    `Nome: ${dados.nome.trim()}`,
    `Veículo: ${dados.modelo.trim()}${tipo === 'completa' && dados.ano.trim() ? ` ${dados.ano.trim()}` : ''}`,
    `Telefone: ${dados.telefone.trim()}`,
  ]
  if (tipo === 'completa' && dados.cidade.trim()) linhas.push(`Cidade do carro: ${dados.cidade.trim()}`)
  return linhas.join('\n')
}

const API_URL = import.meta.env.VITE_API_URL || ''

function FormCotacao() {
  const [tipo, setTipo] = useState('rapida')
  const [dados, setDados] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [tentou, setTentou] = useState(false)
  const [status, setStatus] = useState('inicial')
  const [armadilha, setArmadilha] = useState('')

  function alterar(evento) {
    const { name, value } = evento.target
    const novos = { ...dados, [name]: value }
    setDados(novos)
    if (tentou) setErros(validar(tipo, novos))
    if (status === 'enviado') setStatus('inicial')
  }

  async function enviar(evento) {
    evento.preventDefault()
    const encontrados = validar(tipo, dados)
    setTentou(true)
    setErros(encontrados)

    const primeiroErro = ORDEM_CAMPOS.find((campo) => encontrados[campo])
    if (primeiroErro) {
      document.getElementById(`campo-${primeiroErro}`)?.focus()
      return
    }

    // Abre a aba ainda dentro do clique, senão o navegador bloqueia como pop-up.
    const janela = window.open('', '_blank')
    if (janela) janela.opener = null
    const link = linkWhatsApp(montarMensagem(tipo, dados))
    setStatus('enviando')

    try {
      const resposta = await fetch(`${API_URL}/api/cotacoes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo, ...dados, site: armadilha }),
        signal: AbortSignal.timeout(5000),
      })
      if (!resposta.ok) console.warn('Pedido não registrado no servidor:', resposta.status)
    } catch (erro) {
      // Sem servidor, a conversa no WhatsApp continua sendo o caminho principal.
      console.warn('Pedido não registrado no servidor:', erro)
    }

    if (janela) janela.location.href = link
    else window.location.href = link
    setStatus('enviado')
  }

  const completa = tipo === 'completa'

  function propsCampo(nome) {
    return {
      id: `campo-${nome}`,
      name: nome,
      value: dados[nome],
      onChange: alterar,
      'aria-invalid': erros[nome] ? 'true' : 'false',
      'aria-describedby': erros[nome] ? `erro-${nome}` : undefined,
    }
  }

  function mensagemErro(campo) {
    return erros[campo] ? <span id={`erro-${campo}`} className="erro">{erros[campo]}</span> : null
  }

  return (
    <form id="cotacao" className="cotacao" onSubmit={enviar} noValidate>
      <h2>Peça sua cotação</h2>

      <div className="alternador" role="group" aria-label="Tipo de cotação">
        <button type="button" aria-pressed={!completa} onClick={() => setTipo('rapida')}>Rápida</button>
        <button type="button" aria-pressed={completa} onClick={() => setTipo('completa')}>Completa</button>
      </div>

      <label className="campo" htmlFor="campo-nome">
        Nome
        <input type="text" autoComplete="name" {...propsCampo('nome')} />
        {mensagemErro('nome')}
      </label>
      <label className="campo" htmlFor="campo-modelo">
        Marca e modelo
        <input type="text" placeholder="Ex.: Civic 2019" {...propsCampo('modelo')} />
        {mensagemErro('modelo')}
      </label>
      <label className="campo" htmlFor="campo-telefone">
        Telefone
        <input type="tel" autoComplete="tel" placeholder="(47) 99999-9999" {...propsCampo('telefone')} />
        {mensagemErro('telefone')}
      </label>

      {completa && (
        <div className="campos-extras">
          <label className="campo" htmlFor="campo-ano">
            Ano
            <input type="text" inputMode="numeric" maxLength={4} {...propsCampo('ano')} />
            {mensagemErro('ano')}
          </label>
          <label className="campo" htmlFor="campo-cidade">
            Cidade do carro
            <input type="text" maxLength={80} {...propsCampo('cidade')} />
          </label>
        </div>
      )}

      <div className="armadilha" aria-hidden="true">
        <label htmlFor="campo-site">Não preencha</label>
        <input id="campo-site" type="text" tabIndex={-1} autoComplete="off" value={armadilha} onChange={(e) => setArmadilha(e.target.value)} />
      </div>

      <button className="botao botao-verde botao-largo" type="submit" disabled={status === 'enviando'}>
        <IconeWhatsApp />
        {status === 'enviando' ? 'Abrindo o WhatsApp…' : 'Enviar pelo WhatsApp'}
      </button>
      <p className={status === 'enviado' ? 'aviso aviso-ok' : 'aviso'} aria-live="polite">
        {status === 'enviado'
          ? 'WhatsApp aberto com sua mensagem. Não abriu? Ligue (47) 99693-5940.'
          : 'Abre o WhatsApp com a mensagem pronta. Você confere e envia.'}
      </p>
    </form>
  )
}

export default FormCotacao
