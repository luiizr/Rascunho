import { useEffect, useState } from 'react'
import { Page, Preloader, Toast } from 'konsta/react'
import { ErroDaApi, type ErrosPorCampo } from '../api/cliente'
import { apagarIdeia } from '../api/ideias'
import {
  NOMES_DOS_PERIODOS,
  aceitarSugestao,
  listarSugestoes,
  organizarIdeias,
  recusarSugestao,
  responderSugestao,
  resumoDaPrioridade,
  type CamposDaSugestao,
  type Sugestao,
} from '../api/sugestoes'
import { AguardandoAssistente } from '../componentes/AguardandoAssistente'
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

/** O que a pessoa fez com cada sugestão, para o resumo do fim. */
type Desfecho = 'aceita' | 'recusada' | 'respondida' | 'descartada'

const NENHUM_DESFECHO: Record<Desfecho, number> = { aceita: 0, recusada: 0, respondida: 0, descartada: 0 }

export function Revisao({ aoFechar }: Props) {
  const [pendentes, setPendentes] = useState<Sugestao[]>([])
  const [total, setTotal] = useState(0)
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [resposta, setResposta] = useState('')
  const [editando, setEditando] = useState(false)
  const [errosDoEditor, setErrosDoEditor] = useState<ErrosPorCampo>({})
  const [aviso, setAviso] = useState('')
  const [desfechos, setDesfechos] = useState(NENHUM_DESFECHO)
  const [organizando, setOrganizando] = useState(false)

  function comecar(lista: Sugestao[]) {
    setPendentes(lista)
    setTotal(lista.length)
    setDesfechos(NENHUM_DESFECHO)
  }

  useEffect(() => {
    listarSugestoes()
      .then(comecar)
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
  async function concluir(desfecho: Desfecho, acao: () => Promise<void>) {
    setEnviando(true)
    try {
      await acao()
      setDesfechos((contagem) => ({ ...contagem, [desfecho]: contagem[desfecho] + 1 }))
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

  /** Manda de novo ao assistente as ideias que voltaram para a captura. */
  async function organizarDeNovo() {
    setOrganizando(true)
    try {
      await organizarIdeias()
      comecar(await listarSugestoes())
    } catch (falha) {
      setAviso(mensagemDe(falha))
    } finally {
      setOrganizando(false)
    }
  }

  if (organizando) return <AguardandoAssistente />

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
          <ResumoDaRevisao
            desfechos={desfechos}
            aoOrganizarDeNovo={organizarDeNovo}
            aoFechar={aoFechar}
          />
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
                    onClick={() => concluir('aceita', () => aceitarSugestao(atual.id))}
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
                  if (resposta.trim()) concluir('respondida', () => responderSugestao(atual.id, resposta.trim()))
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
                  onClick={() => concluir('recusada', () => recusarSugestao(atual.id))}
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
                onClick={() => concluir('descartada', () => apagarIdeia(atual.ideia.id))}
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
          aoSalvar={(campos) => concluir('aceita', () => aceitarSugestao(atual.id, campos))}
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

const plural = (quantidade: number, um: string, varios: string) =>
  `${quantidade} ${quantidade === 1 ? um : varios}`

/**
 * Fim da revisão: diz o que aconteceu com cada sugestão, para ninguém
 * voltar à captura sem entender por que algumas ideias continuam lá.
 */
function ResumoDaRevisao({
  desfechos,
  aoOrganizarDeNovo,
  aoFechar,
}: {
  desfechos: Record<Desfecho, number>
  aoOrganizarDeNovo: () => void
  aoFechar: () => void
}) {
  const linhas: { icone: NomeDoIcone; texto: string }[] = []
  const { aceita, respondida, recusada, descartada } = desfechos
  // Escolhe a forma do verbo pela quantidade: "voltou" ou "voltaram".
  const conforme = (quantidade: number, um: string, varios: string) => (quantidade === 1 ? um : varios)
  if (aceita)
    linhas.push({
      icone: 'check_circle',
      texto: `${plural(aceita, 'aceita', 'aceitas')}: ${conforme(aceita, 'já está guardada e vai', 'já estão guardadas e vão')} aparecer em Hoje e Semana quando essas telas chegarem.`,
    })
  if (respondida)
    linhas.push({
      icone: 'help',
      texto: `${plural(respondida, 'respondida', 'respondidas')}: ${conforme(respondida, 'voltou', 'voltaram')} para a captura com a sua resposta. Organize de novo para o assistente usar o que você disse.`,
    })
  if (recusada)
    linhas.push({
      icone: 'close',
      texto: `${plural(recusada, 'recusada', 'recusadas')}: ${conforme(recusada, 'voltou', 'voltaram')} para a captura como ${conforme(recusada, 'ideia solta', 'ideias soltas')}.`,
    })
  if (descartada)
    linhas.push({
      icone: 'delete',
      texto: `${plural(descartada, 'descartada', 'descartadas')}: ${conforme(descartada, 'foi apagada', 'foram apagadas')}.`,
    })

  return (
    <div className="py-8">
      <div className="text-center">
        <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-tipo-habito text-tipo-on-habito">
          <Icone nome="check_circle" className="h-8 w-8" />
        </span>
        <p className="titulo text-[26px] leading-8 font-bold text-texto">Tudo revisado</p>
      </div>

      {linhas.length > 0 && (
        <ul className="mt-6 space-y-2">
          {linhas.map((linha) => (
            <li
              key={linha.icone}
              className="flex gap-3 rounded-2xl border border-borda/40 bg-cartao p-4 text-sm text-texto"
            >
              <Icone nome={linha.icone} className="h-5 w-5 shrink-0 text-texto-suave" />
              {linha.texto}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 space-y-2">
        {respondida > 0 && (
          <Botao className="w-full" onClick={aoOrganizarDeNovo}>
            <Icone nome="wand_stars" className="h-5 w-5" />
            Organizar de novo com as respostas
          </Botao>
        )}
        <Botao variante={respondida > 0 ? 'suave' : 'principal'} className="w-full" onClick={aoFechar}>
          Voltar para a captura
        </Botao>
      </div>
    </div>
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
  const prioridade = resumoDaPrioridade(sugestao.importancia, sugestao.urgencia)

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

      {temPrazo && (prioridade || sugestao.periodo || sugestao.duracao_minutos) && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {prioridade && <Detalhe icone="flag">{prioridade}</Detalhe>}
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
