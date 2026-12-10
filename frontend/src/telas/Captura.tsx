import { useState, type FormEvent } from 'react'
import {
  BlockTitle,
  Fab,
  List,
  ListInput,
  ListItem,
  Navbar,
  Page,
  Tabbar,
  TabbarLink,
} from 'konsta/react'
import { Icone } from '../componentes/Icone'

/**
 * UC02 – Capturar uma ideia (docs/casos-de-uso/uc02-capturar-ideia.md).
 *
 * Prova de conceito do visual com Konsta UI. As ideias ainda ficam só na
 * memória da página; a gravação pela API entra quando o UC02 for
 * implementado no backend.
 */

type Ideia = {
  id: number
  texto: string
  criadaEm: Date
}

const IDEIAS_DE_EXEMPLO: Ideia[] = [
  { id: 3, texto: 'Montar portfólio no GitHub', criadaEm: new Date(Date.now() - 2 * 60 * 1000) },
  { id: 2, texto: 'Ligar pro dentista', criadaEm: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { id: 1, texto: 'Ler mais à noite', criadaEm: new Date(Date.now() - 26 * 60 * 60 * 1000) },
]

const tempoRelativo = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })

function haQuantoTempo(data: Date): string {
  const minutos = Math.round((data.getTime() - Date.now()) / 60000)
  if (minutos > -1) return 'agora'
  if (minutos > -60) return tempoRelativo.format(minutos, 'minute')
  const horas = Math.round(minutos / 60)
  if (horas > -24) return tempoRelativo.format(horas, 'hour')
  return tempoRelativo.format(Math.round(horas / 24), 'day')
}

export function Captura() {
  const [texto, setTexto] = useState('')
  const [ideias, setIdeias] = useState<Ideia[]>(IDEIAS_DE_EXEMPLO)

  function guardar(evento: FormEvent) {
    evento.preventDefault()
    const limpo = texto.trim()
    if (!limpo) return

    setIdeias((atuais) => [{ id: Date.now(), texto: limpo, criadaEm: new Date() }, ...atuais])
    setTexto('')
  }

  return (
    <Page>
      <Navbar
        title="Rascunho"
        right={
          <button type="button" aria-label="Perfil" className="flex h-12 w-12 items-center justify-center">
            <Icone nome="account_circle" />
          </button>
        }
      />

      <form onSubmit={guardar}>
        <List className="!my-4">
          <ListInput
            label="Nova ideia"
            floatingLabel
            type="text"
            placeholder="No que você está pensando?"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            info="Enter guarda e limpa o campo"
            autoFocus
            clearButton={texto.length > 0}
            onClear={() => setTexto('')}
          />
        </List>
      </form>

      <div className="mx-4 flex items-center gap-3 rounded-xl bg-md-light-primary-container p-4 text-md-light-on-primary-container">
        <Icone nome="wand_stars" />
        <div>
          <p className="font-medium">{ideias.length} ideias soltas</p>
          <p className="text-sm">O assistente pode sugerir como organizar</p>
        </div>
      </div>

      <BlockTitle>Recentes</BlockTitle>
      <List className="!mb-40">
        {ideias.map((ideia) => (
          <ListItem
            key={ideia.id}
            media={<Icone nome="lightbulb" className="text-md-light-on-surface-variant" />}
            title={ideia.texto}
            footer={haQuantoTempo(ideia.criadaEm)}
          />
        ))}
      </List>

      <Fab
        className="fixed right-4 bottom-24 z-20"
        icon={<Icone nome="wand_stars" />}
        text="Organizar"
        textPosition="after"
      />

      <Tabbar labels icons className="fixed bottom-0 left-0">
        <TabbarLink active icon={<Icone nome="edit_note-fill" />} label="Capturar" />
        <TabbarLink icon={<Icone nome="today" />} label="Hoje" />
        <TabbarLink icon={<Icone nome="date_range" />} label="Semana" />
        <TabbarLink icon={<Icone nome="menu_book" />} label="Caderno" />
      </Tabbar>
    </Page>
  )
}
