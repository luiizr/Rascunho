import { requisicao } from './cliente'

/** UC03 (organizar ideias) e UC04 (revisar sugestões). */

export type Tipo = 'tarefa' | 'projeto' | 'habito' | 'algum_dia'
export type Importancia = 'alta' | 'media' | 'baixa'
export type Urgencia = 'urgente' | 'nao_urgente'
export type Periodo = 'hoje' | 'esta_semana' | 'proxima_semana' | 'sem_data'

/** Campos que o usuário pode conferir e mudar antes de aceitar. */
export type CamposDaSugestao = {
  tipo: Tipo | ''
  proxima_acao: string
  subtarefas: string[]
  importancia: Importancia | ''
  urgencia: Urgencia | ''
  periodo: Periodo | ''
  duracao_minutos: number | null
  motivo: string
}

export type Sugestao = CamposDaSugestao & {
  id: number
  ideia: { id: number; texto: string; resposta: string }
  resultado: 'sugestao' | 'preciso_de_voce'
  pergunta: string
}

export type ResultadoDaOrganizacao = {
  sugestoes: number
  perguntas: number
  restantes: number
}

export function organizarIdeias(): Promise<ResultadoDaOrganizacao> {
  return requisicao<ResultadoDaOrganizacao>('/organizacoes/', { method: 'POST' })
}

export function listarSugestoes(): Promise<Sugestao[]> {
  return requisicao<Sugestao[]>('/sugestoes/')
}

export function aceitarSugestao(id: number, campos: Partial<CamposDaSugestao> = {}): Promise<void> {
  return requisicao<void>(`/sugestoes/${id}/aceitar/`, {
    method: 'POST',
    body: JSON.stringify(campos),
  })
}

export function recusarSugestao(id: number): Promise<void> {
  return requisicao<void>(`/sugestoes/${id}/recusar/`, { method: 'POST' })
}

export function responderSugestao(id: number, resposta: string): Promise<void> {
  return requisicao<void>(`/sugestoes/${id}/responder/`, {
    method: 'POST',
    body: JSON.stringify({ resposta }),
  })
}

export const NOMES_DOS_TIPOS: Record<Tipo, string> = {
  tarefa: 'Tarefa',
  projeto: 'Projeto',
  habito: 'Hábito',
  algum_dia: 'Algum dia',
}

export const NOMES_DOS_PERIODOS: Record<Periodo, string> = {
  hoje: 'Hoje',
  esta_semana: 'Esta semana',
  proxima_semana: 'Próxima semana',
  sem_data: 'Sem data',
}

export const NOMES_DAS_IMPORTANCIAS: Record<Importancia, string> = {
  alta: 'Muito importante',
  media: 'Importante',
  baixa: 'Pouco importante',
}

/**
 * Junta importância e urgência numa frase só, para não parecer que uma
 * contradiz a outra ("Importante" ao lado de "Pode esperar" confundia).
 * Exemplos: "Importante e urgente", "Muito importante, sem pressa".
 */
export function resumoDaPrioridade(importancia: Importancia | '', urgencia: Urgencia | ''): string {
  const urgente = urgencia === 'urgente'
  if (!importancia) return urgencia ? (urgente ? 'Urgente' : 'Sem pressa') : ''
  const nome = NOMES_DAS_IMPORTANCIAS[importancia]
  if (!urgencia) return nome
  return urgente ? `${nome} e urgente` : `${nome}, sem pressa`
}
