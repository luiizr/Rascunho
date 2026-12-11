import accountCircle from '@material-symbols/svg-400/rounded/account_circle.svg'
import add from '@material-symbols/svg-400/rounded/add.svg'
import arrowBack from '@material-symbols/svg-400/rounded/arrow_back.svg'
import calendarToday from '@material-symbols/svg-400/rounded/calendar_today.svg'
import check from '@material-symbols/svg-400/rounded/check.svg'
import checkCircle from '@material-symbols/svg-400/rounded/check_circle.svg'
import close from '@material-symbols/svg-400/rounded/close.svg'
import dateRange from '@material-symbols/svg-400/rounded/date_range.svg'
import deleteIcone from '@material-symbols/svg-400/rounded/delete.svg'
import edit from '@material-symbols/svg-400/rounded/edit.svg'
import editNotePreenchido from '@material-symbols/svg-400/rounded/edit_note-fill.svg'
import editNote from '@material-symbols/svg-400/rounded/edit_note.svg'
import eventUpcoming from '@material-symbols/svg-400/rounded/event_upcoming.svg'
import flag from '@material-symbols/svg-400/rounded/flag.svg'
import folder from '@material-symbols/svg-400/rounded/folder.svg'
import help from '@material-symbols/svg-400/rounded/help.svg'
import logout from '@material-symbols/svg-400/rounded/logout.svg'
import menuBook from '@material-symbols/svg-400/rounded/menu_book.svg'
import moreVert from '@material-symbols/svg-400/rounded/more_vert.svg'
import repeat from '@material-symbols/svg-400/rounded/repeat.svg'
import schedule from '@material-symbols/svg-400/rounded/schedule.svg'
import stylusNote from '@material-symbols/svg-400/rounded/stylus_note.svg'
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
  add,
  arrow_back: arrowBack,
  calendar_today: calendarToday,
  check,
  check_circle: checkCircle,
  close,
  date_range: dateRange,
  delete: deleteIcone,
  edit,
  edit_note: editNote,
  'edit_note-fill': editNotePreenchido,
  event_upcoming: eventUpcoming,
  flag,
  folder,
  help,
  logout,
  menu_book: menuBook,
  more_vert: moreVert,
  repeat,
  schedule,
  stylus_note: stylusNote,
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
 *
 * O tamanho padrão é 24 px. Quando a classe recebida já define a altura,
 * o padrão sai, porque no Tailwind duas classes de altura no mesmo
 * elemento não têm ordem garantida.
 */
export function Icone({ nome, className = '' }: Props) {
  const url = `url("${ICONES[nome]}")`
  const tamanho = /(^|\s)h-/.test(className) ? '' : 'h-6 w-6'
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${tamanho} ${className}`}
      style={{ maskImage: url, WebkitMaskImage: url, maskSize: 'contain', maskRepeat: 'no-repeat' }}
    />
  )
}
