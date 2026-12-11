import type { ButtonHTMLAttributes } from 'react'

/**
 * Botão do Rascunho.
 *
 * - principal: ação mais importante da tela (fundo índigo).
 * - suave: ação secundária (fundo índigo claro).
 * - texto: ação de menor peso, sem fundo.
 *
 * Todos têm 48 px de altura, o alvo de toque adotado no docs/design.md.
 */

type Variante = 'principal' | 'suave' | 'texto'

const ESTILOS: Record<Variante, string> = {
  principal: 'bg-primaria text-white hover:bg-primaria-forte',
  suave: 'bg-primaria-suave text-primaria-forte hover:bg-primaria-suave/70',
  texto: 'text-texto-suave hover:bg-recuo',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante
}

export function Botao({ variante = 'principal', className = '', type = 'button', ...resto }: Props) {
  return (
    <button
      type={type}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${ESTILOS[variante]} ${className}`}
      {...resto}
    />
  )
}
