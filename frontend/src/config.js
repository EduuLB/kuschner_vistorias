// Endereço do backend quando ele roda em outro domínio (deploy no Railway). Vazio = mesmo servidor.
export const API_URL = import.meta.env.VITE_API_URL || ''

export const CONTATO = {
  whatsapp: '5547996935940',
  telefone: '(47) 99693-5940',
  telefoneLink: 'tel:+5547996935940',
  email: 'kurschnervistorias@gmail.com',
  avaliacoes: 'https://share.google/9GPE7OZgcKvsEYq3w',
}

export const MENSAGEM_PADRAO = 'Olá, Matheus! Vim pelo site e quero uma vistoria cautelar.'

export function linkWhatsApp(texto = MENSAGEM_PADRAO) {
  return `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`
}
