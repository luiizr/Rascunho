import { useEffect, useState, type FormEvent } from 'react'
import {
  Actions,
  ActionsButton,
  ActionsGroup,
  ActionsLabel,
  BlockTitle,
  Fab,
  List,
  ListInput,
  ListItem,
  Navbar,
  Page,
  Preloader,
  Tabbar,
  TabbarLink,
  Toast,
} from 'konsta/react'
import { ErroDaApi } from '../api/cliente'
import { apagarIdeia, guardarIdeia, listarIdeias, type Ideia } from '../api/ideias'
import type { Usuario } from '../api/sessao'
import { listarSugestoes, organizarIdeias } from '../api/sugestoes'
import { Icone } from '../componentes/Icone'

/** UC02 – Capturar uma ideia (docs/casos-de-uso/uc02-capturar-ideia.md). */

const tempoRelativo = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })

function haQuantoTempo(dataIso: string): string {
  const minutos = Math.round((new Date(dataIso).getTime() - Date.now()) / 60000)
  if (minutos > -1) return 'agora'
  if (minutos > -60) return tempoRelativo.format(minutos, 'minute')
  const horas = Math.round(minutos / 60)
  if (horas > -24) return tempoRelativo.format(horas, 'hour')
  return tempoRelativo.format(Math.round(horas / 24), 'day')
}

function mensagemDe(falha: unknown): string {
  return falha instanceof ErroDaApi ? falha.message : 'Algo deu errado. Tente de novo.'
}

type Props = {
  usuario: Usuario
  aoSair: () => void
  aoRevisar: () => void
}

export function Captura({ usuario, aoSair, aoRevisar }: Props) {
  const [texto, setTexto] = useState('')
  const [ideias, setIdeias] = useState<Ideia[]>([])
  const [carregando, setCarregando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [aviso, setAviso] = useState('')
  const [perfilAberto, setPerfilAberto] = useState(false)
  const [paraRevisar, setParaRevisar] = useState(0)
  const [organizando, setOrganizando] = useState(false)

  useEffect(() => {
    listarIdeias()
      .then(setIdeias)
      .catch((falha) => setAviso(mensagemDe(falha)))
      .finally(() => setCarregando(false))
    // Sugestões de uma organização anterior que ainda esperam revisão.
    listarSugestoes()
      .then((lista) => setParaRevisar(lista.length))
      .catch(() => undefined)
  }, [])

  // O aviso some sozinho depois de alguns segundos.
  useEffect(() => {
    if (!aviso) return
    const temporizador = setTimeout(() => setAviso(''), 4000)
    return () => clearTimeout(temporizador)
  }, [aviso])

  async function guardar(evento: FormEvent) {
    evento.preventDefault()
    const limpo = texto.trim()
    if (!limpo || guardando) return

    // O texto só sai da caixa depois que a API confirma (extensões 3a e 3b).
    setGuardando(true)
    try {
      const nova = await guardarIdeia(limpo)
      setIdeias((atuais) => [nova, ...atuais])
      setTexto('')
    } catch (falha) {
      setAviso(`Não foi possível guardar. ${mensagemDe(falha)}`)
    } finally {
      setGuardando(false)
    }
  }

  /** UC03: manda as ideias para o assistente e abre a revisão (UC04). */
  async function organizar() {
    if (organizando) return
    setOrganizando(true)
    try {
      await organizarIdeias()
      aoRevisar()
    } catch (falha) {
      setAviso(mensagemDe(falha))
      setOrganizando(false)
    }
  }

  async function apagar(ideia: Ideia) {
    setIdeias((atuais) => atuais.filter((outra) => outra.id !== ideia.id))
    try {
      await apagarIdeia(ideia.id)
    } catch (falha) {
      // Se a API recusar, a ideia volta para a lista.
      setIdeias((atuais) => [ideia, ...atuais])
      setAviso(mensagemDe(falha))
    }
  }

  return (
    <Page>
      <Navbar
        title="Rascunho"
        right={
          <button
            type="button"
            aria-label="Perfil"
            className="flex h-12 w-12 items-center justify-center"
            onClick={() => setPerfilAberto(true)}
          >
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
            info={guardando ? 'Guardando…' : 'Enter guarda e limpa o campo'}
            autoFocus
            readOnly={guardando}
            clearButton={texto.length > 0 && !guardando}
            onClear={() => setTexto('')}
          />
        </List>
      </form>

      {paraRevisar > 0 && (
        <button
          type="button"
          onClick={aoRevisar}
          className="mx-4 mb-3 flex w-[calc(100%-2rem)] items-center gap-3 rounded-xl bg-rascunho-tertiary-container p-4 text-left text-rascunho-on-tertiary-container"
        >
          <Icone nome="help" />
          <span className="flex-1">
            <span className="block font-medium">
              {paraRevisar === 1 ? '1 sugestão para revisar' : `${paraRevisar} sugestões para revisar`}
            </span>
            <span className="block text-sm">Nada muda nas suas listas sem o seu OK</span>
          </span>
        </button>
      )}

      {ideias.length > 0 && (
        <div className="mx-4 flex items-center gap-3 rounded-xl bg-md-light-primary-container p-4 text-md-light-on-primary-container">
          <Icone nome="wand_stars" />
          <div>
            <p className="font-medium">
              {ideias.length === 1 ? '1 ideia solta' : `${ideias.length} ideias soltas`}
            </p>
            <p className="text-sm">O assistente pode sugerir como organizar</p>
          </div>
        </div>
      )}

      <BlockTitle>Recentes</BlockTitle>
      {carregando ? (
        <div className="flex justify-center py-8">
          <Preloader />
        </div>
      ) : ideias.length === 0 ? (
        <p className="mx-4 mt-4 text-md-light-on-surface-variant">
          Nada por aqui ainda. Escreva a primeira ideia acima.
        </p>
      ) : (
        <List className="!mb-40">
          {ideias.map((ideia) => (
            <ListItem
              key={ideia.id}
              media={<Icone nome="lightbulb" className="text-md-light-on-surface-variant" />}
              title={ideia.texto}
              footer={haQuantoTempo(ideia.criada_em)}
              after={
                <button
                  type="button"
                  aria-label={`Apagar "${ideia.texto}"`}
                  className="flex h-12 w-12 items-center justify-center text-md-light-on-surface-variant"
                  onClick={() => apagar(ideia)}
                >
                  <Icone nome="delete" className="h-5 w-5" />
                </button>
              }
            />
          ))}
        </List>
      )}

      {ideias.length > 0 && (
        <Fab
          className="fixed right-4 bottom-24 z-20"
          icon={organizando ? <Preloader className="h-6 w-6" /> : <Icone nome="wand_stars" />}
          text={organizando ? 'Organizando…' : 'Organizar'}
          textPosition="after"
          onClick={organizar}
          aria-busy={organizando}
        />
      )}

      <Tabbar labels icons className="fixed bottom-0 left-0">
        <TabbarLink active icon={<Icone nome="edit_note-fill" />} label="Capturar" />
        <TabbarLink icon={<Icone nome="today" />} label="Hoje" />
        <TabbarLink icon={<Icone nome="date_range" />} label="Semana" />
        <TabbarLink icon={<Icone nome="menu_book" />} label="Caderno" />
      </Tabbar>

      <Actions opened={perfilAberto} onBackdropClick={() => setPerfilAberto(false)}>
        <ActionsGroup>
          <ActionsLabel>
            {usuario.nome} · {usuario.email}
          </ActionsLabel>
          <ActionsButton
            onClick={() => {
              setPerfilAberto(false)
              aoSair()
            }}
          >
            <span className="flex items-center gap-3">
              <Icone nome="logout" />
              Sair
            </span>
          </ActionsButton>
        </ActionsGroup>
      </Actions>

      <Toast position="center" opened={Boolean(aviso)}>
        {aviso}
      </Toast>
    </Page>
  )
}
