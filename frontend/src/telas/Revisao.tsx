import { useEffect, useState } from 'react'
import { Block, Button, List, ListInput, Navbar, Page, Preloader, Progressbar, Toast } from 'konsta/react'
import { ErroDaApi, type ErrosPorCampo } from '../api/cliente'
import { apagarIdeia } from '../api/ideias'
import {
  NOMES_DAS_IMPORTANCIAS,
  NOMES_DOS_PERIODOS,
  NOMES_DOS_TIPOS,
  aceitarSugestao,
  listarSugestoes,
  recusarSugestao,
  responderSugestao,
  type CamposDaSugestao,
  type Sugestao,
} from '../api/sugestoes'
import { EditorDeSugestao } from '../componentes/EditorDeSugestao'
import { Icone } from '../componentes/Icone'

/** UC04 – Revisar as sugestões (docs/casos-de-uso/uc04-revisar-sugestoes.md). */

// Cor do chip de cada tipo, a mesma da seção 4 do docs/design.md.
const CORES_DOS_TIPOS = {
  tarefa: 'bg-tipo-tarefa text-tipo-on-tarefa',
  projeto: 'bg-rascunho-tertiary-container text-rascunho-on-tertiary-container',
  habito: 'bg-tipo-habito text-tipo-on-habito',
  algum_dia: 'bg-tipo-algum-dia text-tipo-on-algum-dia',
} as const

function mensagemDe(falha: unknown): string {
  return falha instanceof ErroDaApi ? falha.message : 'Algo deu errado. Tente de novo.'
}

function camposDe(sugestao: Sugestao): CamposDaSugestao {
  return {
    tipo: sugestao.tipo,
    proxima_acao: sugestao.proxima_acao,
    subtarefas: sugestao.subtarefas,
    importancia: sugestao.importancia,
    urgencia: sugestao.urgencia,
    periodo: sugestao.periodo || 'sem_data',
    duracao_minutos: sugestao.duracao_minutos,
    motivo: sugestao.motivo,
  }
}

type Props = {
  aoFechar: () => void
}

export function Revisao({ aoFechar }: Props) {
  const [pendentes, setPendentes] = useState<Sugestao[]>([])
  const [total, setTotal] = useState(0)
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [resposta, setResposta] = useState('')
  const [editando, setEditando] = useState(false)
  const [errosDoEditor, setErrosDoEditor] = useState<ErrosPorCampo>({})
  const [aviso, setAviso] = useState('')

  useEffect(() => {
    listarSugestoes()
      .then((lista) => {
        setPendentes(lista)
        setTotal(lista.length)
      })
      .catch((falha) => setAviso(mensagemDe(falha)))
      .finally(() => setCarregando(false))
  }, [])

  useEffect(() => {
    if (!aviso) return
    const temporizador = setTimeout(() => setAviso(''), 4000)
    return () => clearTimeout(temporizador)
  }, [aviso])

  const atual = pendentes[0]
  const revisadas = total - pendentes.length

  /** Executa a ação e, se der certo, passa para a próxima sugestão. */
  async function concluir(acao: () => Promise<void>) {
    setEnviando(true)
    try {
      await acao()
      setPendentes((lista) => lista.slice(1))
      setResposta('')
      setEditando(false)
      setErrosDoEditor({})
    } catch (falha) {
      if (falha instanceof ErroDaApi && Object.keys(falha.campos).length > 0) {
        setErrosDoEditor(falha.campos)
        setEditando(true)
      } else {
        setAviso(mensagemDe(falha))
      }
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Page>
      <Navbar
        title="Revisar"
        left={
          <button
            type="button"
            aria-label="Fechar a revisão"
            className="flex h-12 w-12 items-center justify-center"
            onClick={aoFechar}
          >
            <Icone nome="close" />
          </button>
        }
        right={total > 0 && atual ? <span className="px-4 text-sm">{`${revisadas + 1} de ${total}`}</span> : null}
      />
      {total > 0 && <Progressbar className="w-full" progress={revisadas / total} />}

      {carregando ? (
        <div className="flex justify-center py-16">
          <Preloader />
        </div>
      ) : !atual ? (
        <Block className="text-center">
          <p className="text-xl">Tudo revisado</p>
          <p className="mt-2 text-md-light-on-surface-variant">
            O que você aceitou já está nas suas listas.
          </p>
          <Button large rounded className="mt-6" onClick={aoFechar}>
            Voltar para a captura
          </Button>
        </Block>
      ) : (
        <Block>
          <p className="text-xs text-md-light-on-surface-variant">Você anotou</p>
          <p className="mt-1 mb-4 italic">“{atual.ideia.texto}”</p>
          {atual.ideia.resposta && (
            <p className="-mt-2 mb-4 text-sm text-md-light-on-surface-variant">
              Sua resposta: {atual.ideia.resposta}
            </p>
          )}

          {atual.resultado === 'sugestao' ? (
            <CartaoDaSugestao sugestao={atual} />
          ) : (
            <div className="rounded-2xl bg-rascunho-error-container p-4 text-rascunho-on-error-container">
              <p className="mb-2 flex items-center gap-2 text-sm font-medium">
                <Icone nome="help" className="h-5 w-5" />
                Preciso de você
              </p>
              <p>{atual.pergunta}</p>
            </div>
          )}

          {atual.resultado === 'sugestao' ? (
            <div className="mt-4 flex gap-2">
              <Button
                large
                rounded
                className="flex-1"
                disabled={enviando}
                onClick={() => concluir(() => aceitarSugestao(atual.id))}
              >
                Aceitar
              </Button>
              <Button large rounded tonal inline className="px-6" onClick={() => setEditando(true)}>
                Editar
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(evento) => {
                evento.preventDefault()
                if (resposta.trim()) concluir(() => responderSugestao(atual.id, resposta.trim()))
              }}
            >
              <List className="!mx-0 !my-4" nested>
                <ListInput
                  outline
                  label="Sua resposta"
                  type="textarea"
                  inputClassName="!h-20 resize-none"
                  value={resposta}
                  onChange={(e) => setResposta(e.target.value)}
                  className="!mx-0"
                />
              </List>
              <Button large rounded type="submit" disabled={enviando || !resposta.trim()}>
                Responder
              </Button>
            </form>
          )}

          <div className="mt-2 flex justify-between">
            {atual.resultado === 'sugestao' ? (
              <Button clear inline disabled={enviando} onClick={() => concluir(() => recusarSugestao(atual.id))}>
                Não, obrigado
              </Button>
            ) : (
              <Button clear inline onClick={() => setEditando(true)}>
                Organizar sozinho
              </Button>
            )}
            <Button
              clear
              inline
              disabled={enviando}
              className="text-md-light-on-surface-variant"
              onClick={() => concluir(() => apagarIdeia(atual.ideia.id))}
            >
              <Icone nome="delete" className="mr-1 h-5 w-5" />
              Descartar
            </Button>
          </div>
        </Block>
      )}

      {atual && (
        <EditorDeSugestao
          aberto={editando}
          titulo={atual.resultado === 'sugestao' ? 'Editar sugestão' : 'Organizar sozinho'}
          inicial={camposDe(atual)}
          erros={errosDoEditor}
          enviando={enviando}
          aoSalvar={(campos) => concluir(() => aceitarSugestao(atual.id, campos))}
          aoFechar={() => {
            setEditando(false)
            setErrosDoEditor({})
          }}
        />
      )}

      <Toast position="center" opened={Boolean(aviso)}>
        {aviso}
      </Toast>
    </Page>
  )
}

function CartaoDaSugestao({ sugestao }: { sugestao: Sugestao }) {
  // Importância, urgência, período e duração só valem para tarefas e
  // projetos; hábitos e "algum dia" não usam esses campos ao serem aceitos.
  const temPrazo = sugestao.tipo === 'tarefa' || sugestao.tipo === 'projeto'
  const detalhes = [
    sugestao.importancia && NOMES_DAS_IMPORTANCIAS[sugestao.importancia],
    sugestao.urgencia === 'urgente' ? 'Urgente' : sugestao.urgencia && 'Pode esperar',
  ].filter(Boolean)

  return (
    <div className="rounded-2xl bg-md-light-surface-2 p-4">
      <p className="mb-3 flex items-center gap-2 text-xs text-md-light-on-primary-container">
        <Icone nome="wand_stars" className="h-4 w-4" />O assistente sugere
      </p>
      {sugestao.tipo && (
        <span className={`inline-block rounded-lg px-3 py-1 text-xs font-medium ${CORES_DOS_TIPOS[sugestao.tipo]}`}>
          {NOMES_DOS_TIPOS[sugestao.tipo]}
        </span>
      )}

      {sugestao.tipo !== 'algum_dia' && (
        <>
          <p className="mt-3 text-xs text-md-light-on-surface-variant">
            {sugestao.tipo === 'habito' ? 'O que repetir' : 'Próxima ação'}
          </p>
          <p className="mt-0.5 text-base">{sugestao.proxima_acao}</p>
        </>
      )}

      {sugestao.subtarefas.length > 0 && (
        <>
          <p className="mt-3 text-xs text-md-light-on-surface-variant">Etapas</p>
          <ul className="mt-0.5 text-sm leading-relaxed">
            {sugestao.subtarefas.map((etapa) => (
              <li key={etapa}>{etapa}</li>
            ))}
          </ul>
        </>
      )}

      {temPrazo && (detalhes.length > 0 || sugestao.periodo || sugestao.duracao_minutos) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {detalhes.map((texto) => (
            <span
              key={texto}
              className="rounded-lg border border-md-light-outline px-2.5 py-1 text-xs text-md-light-on-surface-variant"
            >
              {texto}
            </span>
          ))}
          {sugestao.periodo && (
            <span className="flex items-center gap-1 rounded-lg border border-md-light-outline px-2.5 py-1 text-xs text-md-light-on-surface-variant">
              <Icone nome="calendar_today" className="h-4 w-4" />
              {NOMES_DOS_PERIODOS[sugestao.periodo]}
            </span>
          )}
          {sugestao.duracao_minutos && (
            <span className="flex items-center gap-1 rounded-lg border border-md-light-outline px-2.5 py-1 text-xs text-md-light-on-surface-variant">
              <Icone nome="schedule" className="h-4 w-4" />
              {sugestao.duracao_minutos} min
            </span>
          )}
        </div>
      )}

      {sugestao.motivo && (
        <>
          <p className="mt-3 text-xs text-md-light-on-surface-variant">Por que importa</p>
          <p className="mt-0.5 text-sm">{sugestao.motivo}</p>
        </>
      )}
    </div>
  )
}
