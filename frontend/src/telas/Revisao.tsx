import { useEffect, useState } from 'react'
import { Page, Preloader, Toast } from 'konsta/react'
import { ErroDaApi, type ErrosPorCampo } from '../api/cliente'
import { apagarIdeia } from '../api/ideias'
import {
  NOMES_DAS_IMPORTANCIAS,
  NOMES_DOS_PERIODOS,
  aceitarSugestao,
  listarSugestoes,
  recusarSugestao,
  responderSugestao,
  type CamposDaSugestao,
  type Sugestao,
} from '../api/sugestoes'
import { Botao } from '../componentes/Botao'
import { CampoDeTexto } from '../componentes/Campo'
import { ChipDoTipo } from '../componentes/ChipDoTipo'
import { EditorDeSugestao } from '../componentes/EditorDeSugestao'
import { Icone, type NomeDoIcone } from '../componentes/Icone'

/** UC04 – Revisar as sugestões (docs/casos-de-uso/uc04-revisar-sugestoes.md). */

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
    <Page className="!bg-fundo">
      <header className="sticky top-0 z-20 bg-fundo">
        <div className="mx-auto flex max-w-md items-center justify-between px-3 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Fechar a revisão"
              className="flex h-12 w-12 items-center justify-center rounded-xl text-texto-suave transition-colors hover:bg-recuo"
              onClick={aoFechar}
            >
              <Icone nome="close" />
            </button>
            <h1 className="titulo text-[22px] leading-7 font-bold text-texto">Revisar</h1>
          </div>
          {total > 0 && atual && (
            <span className="mr-2 rounded-full bg-primaria-suave px-3 py-1 text-xs font-semibold text-primaria-forte">
              {`${revisadas + 1} de ${total}`}
            </span>
          )}
        </div>
        {total > 0 && (
          <div className="mx-auto max-w-md px-5 pb-2">
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-recuo-forte"
              role="progressbar"
              aria-label="Sugestões revisadas"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={revisadas}
            >
              <div
                className="h-full rounded-full bg-primaria transition-all duration-500"
                style={{ width: `${(revisadas / total) * 100}%` }}
              />
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-md px-5 pt-3 pb-10">
        {carregando ? (
          <div className="flex justify-center py-16">
            <Preloader />
          </div>
        ) : !atual ? (
          <div className="py-12 text-center">
            <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-tipo-habito text-tipo-on-habito">
              <Icone nome="check_circle" className="h-8 w-8" />
            </span>
            <p className="titulo text-[26px] leading-8 font-bold text-texto">Tudo revisado</p>
            <p className="mt-2 text-texto-suave">O que você aceitou já está nas suas listas.</p>
            <Botao className="mt-8 w-full" onClick={aoFechar}>
              Voltar para a captura
            </Botao>
          </div>
        ) : (
          <>
            <section className="mb-4 rounded-2xl bg-recuo px-4 py-3">
              <p className="text-xs font-medium text-texto-suave">Você anotou</p>
              <p className="mt-1 text-[15px] text-texto italic">“{atual.ideia.texto}”</p>
              {atual.ideia.resposta && (
                <p className="mt-2 text-sm text-texto-suave">Sua resposta: {atual.ideia.resposta}</p>
              )}
            </section>

            {atual.resultado === 'sugestao' ? (
              <>
                <CartaoDaSugestao sugestao={atual} />
                <div className="mt-4 flex gap-2">
                  <Botao
                    className="flex-1"
                    disabled={enviando}
                    onClick={() => concluir(() => aceitarSugestao(atual.id))}
                  >
                    <Icone nome="check" className="h-5 w-5" />
                    Aceitar
                  </Botao>
                  <Botao variante="suave" onClick={() => setEditando(true)}>
                    <Icone nome="edit" className="h-5 w-5" />
                    Editar
                  </Botao>
                </div>
              </>
            ) : (
              <form
                onSubmit={(evento) => {
                  evento.preventDefault()
                  if (resposta.trim()) concluir(() => responderSugestao(atual.id, resposta.trim()))
                }}
              >
                <div className="rounded-2xl border border-atencao/20 bg-atencao-suave p-4 text-atencao">
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Icone nome="help" className="h-5 w-5" />
                    Preciso de você
                  </p>
                  <p className="text-[15px]">{atual.pergunta}</p>
                </div>
                <div className="mt-4">
                  <CampoDeTexto
                    rotulo="Sua resposta"
                    rows={3}
                    value={resposta}
                    onChange={(e) => setResposta(e.target.value)}
                  />
                </div>
                <Botao type="submit" className="mt-4 w-full" disabled={enviando || !resposta.trim()}>
                  Responder
                </Botao>
              </form>
            )}

            <div className="mt-2 flex justify-between">
              {atual.resultado === 'sugestao' ? (
                <Botao
                  variante="texto"
                  disabled={enviando}
                  onClick={() => concluir(() => recusarSugestao(atual.id))}
                >
                  Não, obrigado
                </Botao>
              ) : (
                <Botao variante="texto" className="!text-primaria-forte" onClick={() => setEditando(true)}>
                  Organizar sozinho
                </Botao>
              )}
              <Botao
                variante="texto"
                disabled={enviando}
                className="hover:!bg-erro-suave/60 hover:!text-erro"
                onClick={() => concluir(() => apagarIdeia(atual.ideia.id))}
              >
                <Icone nome="delete" className="h-5 w-5" />
                Descartar
              </Botao>
            </div>
          </>
        )}
      </main>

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

function Detalhe({ icone, children }: { icone?: NomeDoIcone; children: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-borda px-2.5 py-1 text-xs font-medium text-texto-suave">
      {icone && <Icone nome={icone} className="h-4 w-4" />}
      {children}
    </span>
  )
}

function CartaoDaSugestao({ sugestao }: { sugestao: Sugestao }) {
  // Importância, urgência, período e duração só valem para tarefas e
  // projetos; hábitos e "algum dia" não usam esses campos ao serem aceitos.
  const temPrazo = sugestao.tipo === 'tarefa' || sugestao.tipo === 'projeto'

  return (
    <section className="rounded-2xl border border-primaria/20 bg-cartao p-4 shadow-suave">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-medium text-primaria-forte">
          <Icone nome="wand_stars" className="h-4 w-4" />O assistente sugere
        </p>
        {sugestao.tipo && <ChipDoTipo tipo={sugestao.tipo} />}
      </div>

      {sugestao.tipo !== 'algum_dia' && (
        <>
          <p className="text-xs font-medium text-texto-suave">
            {sugestao.tipo === 'habito' ? 'O que repetir' : 'Próxima ação'}
          </p>
          <p className="titulo mt-0.5 text-lg leading-6 font-semibold text-texto">{sugestao.proxima_acao}</p>
        </>
      )}

      {sugestao.subtarefas.length > 0 && (
        <>
          <p className="mt-4 text-xs font-medium text-texto-suave">Etapas</p>
          <ol className="mt-1 space-y-1 text-sm text-texto">
            {sugestao.subtarefas.map((etapa, posicao) => (
              <li key={etapa} className="flex gap-2">
                <span className="w-4 shrink-0 text-texto-apoio">{posicao + 1}.</span>
                {etapa}
              </li>
            ))}
          </ol>
        </>
      )}

      {temPrazo && (sugestao.importancia || sugestao.urgencia || sugestao.periodo || sugestao.duracao_minutos) && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {sugestao.importancia && (
            <Detalhe>{NOMES_DAS_IMPORTANCIAS[sugestao.importancia]}</Detalhe>
          )}
          {sugestao.urgencia && <Detalhe>{sugestao.urgencia === 'urgente' ? 'Urgente' : 'Pode esperar'}</Detalhe>}
          {sugestao.periodo && <Detalhe icone="calendar_today">{NOMES_DOS_PERIODOS[sugestao.periodo]}</Detalhe>}
          {sugestao.duracao_minutos && <Detalhe icone="schedule">{`${sugestao.duracao_minutos} min`}</Detalhe>}
        </div>
      )}

      {sugestao.motivo && (
        <div className="mt-4 border-t border-recuo-forte pt-3">
          <p className="text-xs font-medium text-texto-suave">Por que importa</p>
          <p className="mt-0.5 text-sm text-texto">{sugestao.motivo}</p>
        </div>
      )}
    </section>
  )
}
