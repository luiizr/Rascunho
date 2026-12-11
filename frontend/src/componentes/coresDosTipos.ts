import type { Tipo } from '../api/sugestoes'

/**
 * Par de fundo e texto de cada tipo de item (docs/design.md, seção 4).
 * A cor ajuda a reconhecer o tipo de relance, mas o nome sempre aparece
 * junto: a cor nunca é o único sinal.
 */
export const CORES_DOS_TIPOS: Record<Tipo, string> = {
  tarefa: 'bg-tipo-tarefa text-tipo-on-tarefa',
  projeto: 'bg-tipo-projeto text-tipo-on-projeto',
  habito: 'bg-tipo-habito text-tipo-on-habito',
  algum_dia: 'bg-tipo-algum-dia text-tipo-on-algum-dia',
}
