import { useEffect, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Actions, ActionsButton, ActionsGroup, ActionsLabel, Page, Preloader, Toast } from 'konsta/react'
import { ErroDaApi } from '../api/cliente'
import { apagarIdeia, guardarIdeia, listarIdeias, type Ideia } from '../api/ideias'
import type { Usuario } from '../api/sessao'
import { listarSugestoes, organizarIdeias } from '../api/sugestoes'
import ilustracao from '../assets/mente-organizando.webp'
import { AguardandoAssistente } from '../componentes/AguardandoAssistente'
import { BarraDeNavegacao, type Aba } from '../componentes/BarraDeNavegacao'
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

const quantasIdeias = (total: number) => (total === 1 ? '1 ideia solta' : `${total} ideias soltas`)

type Props = {
  usuario: Usuario
  aoSair: () => void
  aoRevisar: () => void
  aoNavegar: (aba: Aba) => void
}

export function Captura({ usuario, aoSair, aoRevisar, aoNavegar }: Props) {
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

  async function guardar(evento?: FormEvent) {
    evento?.preventDefault()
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

  // Enter guarda; Shift+Enter quebra a linha, para ideias mais longas.
  function aoTeclar(evento: KeyboardEvent<HTMLTextAreaElement>) {
    if (evento.key === 'Enter' && !evento.shiftKey && !evento.nativeEvent.isComposing) {
      evento.preventDefault()
      guardar()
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

  // O assistente recebe no máximo 10 ideias por vez (UC03).
  if (organizando) {
    return <AguardandoAssistente quantidade={Math.min(ideias.length, 10)} />
  }

  return (
    <Page className="!bg-fundo">
      <header className="sticky top-0 z-20 bg-fundo">
        <div className="mx-auto flex max-w-md items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primaria-suave text-primaria-forte">
              <Icone nome="stylus_note" />
            </span>
            <div>
              <h1 className="titulo text-[22px] leading-7 font-bold text-texto">Rascunho</h1>
              {ideias.length > 0 && (
                <p className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-primaria-suave px-2.5 py-0.5 text-xs font-semibold text-primaria-forte">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primaria" />
                  {quantasIdeias(ideias.length)}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Perfil"
            className="flex h-12 w-12 items-center justify-center rounded-xl text-texto-suave transition-colors hover:bg-recuo"
            onClick={() => setPerfilAberto(true)}
          >
            <Icone nome="account_circle" />
          </button>
        </div>
      </header>

      <main className={`mx-auto max-w-md space-y-6 px-5 pt-2 ${ideias.length > 0 ? 'pb-44' : 'pb-28'}`}>
        <form
          onSubmit={guardar}
          aria-label="Capturar uma ideia"
          className="rounded-2xl border border-borda/50 bg-cartao p-4 shadow-suave transition-colors focus-within:border-primaria"
        >
          <label htmlFor="nova-ideia" className="sr-only">
            Nova ideia
          </label>
          <textarea
            id="nova-ideia"
            rows={2}
            placeholder="No que você está pensando?"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={aoTeclar}
            readOnly={guardando}
            autoFocus
            className="w-full resize-none border-0 bg-transparent p-0 text-base text-texto placeholder:text-texto-apoio focus:outline-none"
          />
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-recuo-forte pt-3">
            <span className="text-xs font-medium text-texto-suave">
              {guardando ? 'Guardando…' : 'Enter guarda a ideia'}
            </span>
            <button
              type="submit"
              disabled={!texto.trim() || guardando}
              className="inline-flex h-12 shrink-0 items-center gap-1.5 rounded-xl bg-primaria px-4 text-sm font-medium text-white transition-all hover:bg-primaria-forte active:scale-95 disabled:opacity-50"
            >
              <Icone nome="add" className="h-[18px] w-[18px]" />
              Salvar
            </button>
          </div>
        </form>

        {paraRevisar > 0 && (
          <button
            type="button"
            onClick={aoRevisar}
            className="flex w-full items-center gap-3 rounded-2xl border border-primaria/30 bg-cartao p-4 text-left shadow-suave transition-colors hover:border-primaria"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primaria-suave text-primaria-forte">
              <Icone nome="wand_stars" />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-texto">
                {paraRevisar === 1 ? '1 sugestão para revisar' : `${paraRevisar} sugestões para revisar`}
              </span>
              <span className="block text-sm text-texto-suave">Nada muda nas suas listas sem o seu OK</span>
            </span>
          </button>
        )}

        <section aria-labelledby="titulo-ideias" className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 id="titulo-ideias" className="text-sm font-medium text-texto-suave">
              Ideias soltas
            </h2>
            {ideias.length > 0 && <span className="text-xs text-texto-apoio">Mais recentes primeiro</span>}
          </div>

          {carregando ? (
            <div className="flex justify-center py-8">
              <Preloader />
            </div>
          ) : ideias.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-borda bg-cartao/60 px-6 pt-4 pb-8 text-center">
              <img
                src={ilustracao}
                alt=""
                width={640}
                height={533}
                className="ilustracao mx-auto mb-2 h-auto w-48"
              />
              <p className="titulo text-lg font-semibold text-texto">Cabeça leve</p>
              <p className="mt-1 text-sm text-texto-suave">Nada por aqui ainda. Escreva a primeira ideia acima.</p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {ideias.map((ideia) => (
                <li
                  key={ideia.id}
                  className="flex items-start justify-between gap-2 rounded-2xl border border-borda/40 bg-cartao py-2 pr-2 pl-4"
                >
                  <div className="flex-1 space-y-1.5 py-2">
                    <p className="text-[15px] leading-snug font-semibold text-texto">{ideia.texto}</p>
                    <p className="flex items-center gap-1.5 text-[13px] text-texto-apoio">
                      <Icone nome="schedule" className="h-3.5 w-3.5" />
                      {haQuantoTempo(ideia.criada_em)}
                    </p>
                    {ideia.resposta && (
                      <p className="text-[13px] text-texto-suave">
                        <span className="mr-1.5 inline-flex items-center gap-1 rounded-full bg-primaria-suave px-2 py-0.5 text-xs font-semibold text-primaria-forte">
                          <Icone nome="check" className="h-3.5 w-3.5" />
                          Respondida
                        </span>
                        {ideia.resposta}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Apagar "${ideia.texto}"`}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-texto-apoio transition-colors hover:bg-erro-suave/60 hover:text-erro"
                    onClick={() => apagar(ideia)}
                  >
                    <Icone nome="delete" className="h-5 w-5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {ideias.length > 0 && (
        <div className="pointer-events-none fixed bottom-20 left-0 z-20 w-full px-5 pb-[env(safe-area-inset-bottom)]">
          <div className="mx-auto max-w-md">
            <button
              type="button"
              onClick={organizar}
              className="pointer-events-auto flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primaria px-5 text-[15px] font-semibold text-white shadow-destaque transition-all hover:bg-primaria-forte active:scale-[0.98]"
            >
              <Icone nome="wand_stars" className="h-5 w-5" />
              Organizar com o assistente
            </button>
          </div>
        </div>
      )}

      <BarraDeNavegacao ativa="Capturar" aoNavegar={aoNavegar} />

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
