import { API_URL } from '../config'

const CHAVE_TOKEN = 'kurschner-admin'

export function lerToken() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_TOKEN))
    if (salvo?.token && salvo.expiraEm > Date.now()) return salvo.token
  } catch {
    // valor antigo ou corrompido: pede o login de novo
  }
  localStorage.removeItem(CHAVE_TOKEN)
  return null
}

export function salvarToken({ token, expiraEm }) {
  localStorage.setItem(CHAVE_TOKEN, JSON.stringify({ token, expiraEm }))
}

export function apagarToken() {
  localStorage.removeItem(CHAVE_TOKEN)
}

// Erro com o status HTTP, para a tela saber quando pedir login de novo (401).
export class ErroApi extends Error {
  constructor(status, mensagem) {
    super(mensagem)
    this.status = status
  }
}

export async function chamarApi(caminho, { token, metodo = 'GET', corpo } = {}) {
  let resposta
  try {
    resposta = await fetch(`${API_URL}/api/admin${caminho}`, {
      method: metodo,
      headers: {
        ...(corpo ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: corpo ? JSON.stringify(corpo) : undefined,
      signal: AbortSignal.timeout(10_000),
    })
  } catch {
    throw new ErroApi(0, 'Sem conexão com o servidor.')
  }

  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) {
    throw new ErroApi(resposta.status, dados.mensagem || 'Algo deu errado. Tente de novo.')
  }
  return dados
}
