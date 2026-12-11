import { NOMES_DOS_TIPOS, type Tipo } from '../api/sugestoes'
import { CORES_DOS_TIPOS } from './coresDosTipos'

/** Etiqueta com o nome e a cor do tipo de item. */
export function ChipDoTipo({ tipo }: { tipo: Tipo }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${CORES_DOS_TIPOS[tipo]}`}>
      {NOMES_DOS_TIPOS[tipo]}
    </span>
  )
}
