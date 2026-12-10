import { App as AppKonsta } from 'konsta/react'
import { Captura } from './telas/Captura'

/**
 * Raiz do app. O tema Material do Konsta UI vale para todas as telas.
 * Por enquanto só existe a tela de captura (UC02), que é a tela inicial.
 */
export default function App() {
  return (
    <AppKonsta theme="material" safeAreas>
      <Captura />
    </AppKonsta>
  )
}
