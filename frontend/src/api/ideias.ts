import { requisicao } from './cliente'

/** UC02 – Capturar uma ideia. */

export type Ideia = {
  id: number
  texto: string
  situacao: 'nao_organizada' | 'organizada'
  /** Resposta a um "preciso de você"; vazia quando não houve pergunta. */
  resposta: string
  criada_em: string
}

export function listarIdeias(): Promise<Ideia[]> {
  return requisicao<Ideia[]>('/ideias/')
}

export function guardarIdeia(texto: string): Promise<Ideia> {
  return requisicao<Ideia>('/ideias/', {
    method: 'POST',
    body: JSON.stringify({ texto }),
  })
}

export function apagarIdeia(id: number): Promise<void> {
  return requisicao<void>(`/ideias/${id}/`, { method: 'DELETE' })
}
