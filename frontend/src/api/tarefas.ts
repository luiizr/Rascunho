import { requisicao } from './cliente'
import type { Importancia, Periodo, Urgencia } from './sugestoes'

/** UC05 – Cumprir as tarefas do dia. */

export type Tarefa = {
  id: number
  titulo: string
  /** Nome do projeto, quando a tarefa é uma etapa de projeto. */
  projeto: string | null
  importancia: Importancia | ''
  urgencia: Urgencia | ''
  periodo: Periodo
  duracao_minutos: number | null
  motivo: string
  concluida: boolean
  concluida_em: string | null
}

export type Habito = {
  id: number
  titulo: string
  motivo: string
}

/** Pendentes de todos os períodos, mais as concluídas hoje. */
export function listarTarefas(): Promise<Tarefa[]> {
  return requisicao<Tarefa[]>('/tarefas/')
}

export function concluirTarefa(id: number): Promise<Tarefa> {
  return requisicao<Tarefa>(`/tarefas/${id}/concluir/`, { method: 'POST' })
}

export function desfazerConclusao(id: number): Promise<Tarefa> {
  return requisicao<Tarefa>(`/tarefas/${id}/desfazer/`, { method: 'POST' })
}

export function moverTarefa(id: number, periodo: Periodo): Promise<Tarefa> {
  return requisicao<Tarefa>(`/tarefas/${id}/`, {
    method: 'PATCH',
    body: JSON.stringify({ periodo }),
  })
}

export function listarHabitos(): Promise<Habito[]> {
  return requisicao<Habito[]>('/habitos/')
}
