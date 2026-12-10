import accountCircle from '@material-symbols/svg-400/rounded/account_circle.svg'
import dateRange from '@material-symbols/svg-400/rounded/date_range.svg'
import editNote from '@material-symbols/svg-400/rounded/edit_note.svg'
import editNotePreenchido from '@material-symbols/svg-400/rounded/edit_note-fill.svg'
import lightbulb from '@material-symbols/svg-400/rounded/lightbulb.svg'
import menuBook from '@material-symbols/svg-400/rounded/menu_book.svg'
import today from '@material-symbols/svg-400/rounded/today.svg'
import wandStars from '@material-symbols/svg-400/rounded/wand_stars.svg'

/**
 * Ícones do Material Symbols (estilo Rounded), em SVG.
 *
 * Cada ícone é importado individualmente: assim o app carrega só os que
 * usa, em vez da fonte completa (mais de 5 MB). Para usar um ícone novo,
 * importe o arquivo e acrescente uma entrada em ICONES.
 */
const ICONES = {
  account_circle: accountCircle,
  date_range: dateRange,
  edit_note: editNote,
  'edit_note-fill': editNotePreenchido,
  lightbulb,
  menu_book: menuBook,
  today,
  wand_stars: wandStars,
} as const

export type NomeDoIcone = keyof typeof ICONES

type Props = {
  nome: NomeDoIcone
  className?: string
}

/**
 * O SVG entra como máscara, então o ícone pinta com a cor do texto ao
 * redor (currentColor), como acontece com uma fonte de ícones.
 */
export function Icone({ nome, className = '' }: Props) {
  const url = `url("${ICONES[nome]}")`
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-6 w-6 shrink-0 bg-current ${className}`}
      style={{ maskImage: url, WebkitMaskImage: url, maskSize: 'contain', maskRepeat: 'no-repeat' }}
    />
  )
}
