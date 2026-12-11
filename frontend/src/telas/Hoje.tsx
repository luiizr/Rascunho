import { useEffect, useState } from 'react'
import { Actions, ActionsButton, ActionsGroup, ActionsLabel, Page, Preloader, Toast } from 'konsta/react'
import { ErroDaApi } from '../api/cliente'
import { NOMES_DOS_PERIODOS, resumoDaPrioridade, type Periodo } from '../api/sugestoes'
import {
  concluirTarefa,
  desfazerConclusao,
  listarHabitos,
  listarTarefas,
  moverTarefa,
  type Habito,
  type Tarefa,
} from '../api/tarefas'
import { BarraDeNavegacao, type Aba } from '../componentes/BarraDeNavegacao'
import { Botao } from '../componentes/Botao'
import { Icone, type NomeDoIcone } from '../componentes/Icone'

/** UC05 – Cumprir as tarefas do dia (docs/casos-de-uso/uc05-tarefas-do-dia.md). */

type Filtro = Periodo | 'habitos'

const FILTROS: { valor: Filtro; nome: string }[] = [
  { valor: 'hoje', nome: 'Hoje' },
  { valor: 'esta_semana', nome: 'Esta semana' },
  { valor: 'proxima_semana', nome: 'Próxima semana' },
  { valor: 'sem_data', nome: 'Sem data' },
  { valor: 'habitos', nome: 'Hábitos' },
]

const PERIODOS = Object.keys(NOMES_DOS_PERIODOS) as Periodo[]

const dataDeHoje = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

function mensagemDe(falha: unknown): string {
  return falha instanceof ErroDaApi ? falha.message : 'Algo deu errado. Tente de novo.'
}

type Props = {
  aoNavegar: (aba: Aba) => void
}

export function Hoje({ aoNavegar }: Props) {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [habitos, setHabitos] = useState<Habito[]>([])
  const [carregando, setCarregando] = useState(true)
  const [filtro, setFiltro] = useState<Filtro>('hoje')
  const [movendo, setMovendo] = useState<Tarefa | null>(null)
  const [aviso, setAviso] = useState('')
  // A data é lida uma vez, quando a tela abre.
  const [agora] = useState(() => new Date())

  useEffect(() => {
    Promise.all([listarTarefas(), listarHabitos()])
      .then(([listaDeTarefas, listaDeHabitos]) => {
        setTarefas(listaDeTarefas)
        setHabitos(listaDeHabitos)
      })
      .catch((falha) => setAviso(mensagemDe(falha)))
      .finally(() => setCarregando(false))
  }, [])

  useEffect(() => {
    if (!aviso) return
    const temporizador = setTimeout(() => setAviso(''), 4000)
    return () => clearTimeout(temporizador)
  }, [aviso])

  /** Troca a tarefa na lista pela versão que a API devolveu. */
  const atualizar = (nova: Tarefa) => setTarefas((lista) => lista.map((t) => (t.id === nova.id ? nova : t)))

  async function alternarConclusao(tarefa: Tarefa) {
    // A marca muda na hora; se a API recusar, volta ao que era.
    atualizar({ ...tarefa, concluida: !tarefa.concluida })
    try {
      atualizar(await (tarefa.concluida ? desfazerConclusao(tarefa.id) : concluirTarefa(tarefa.id)))
    } catch (falha) {
      atualizar(tarefa)
      setAviso(mensagemDe(falha))
    }
  }

  async function mover(tarefa: Tarefa, periodo: Periodo) {
    setMovendo(null)
    if (periodo === tarefa.periodo) return
    try {
      atualizar(await moverTarefa(tarefa.id, periodo))
      setAviso(`Movida para ${NOMES_DOS_PERIODOS[periodo].toLowerCase()}.`)
    } catch (falha) {
      setAviso(mensagemDe(falha))
    }
  }

  const doPeriodo = (periodo: Periodo) => tarefas.filter((tarefa) => tarefa.periodo === periodo)
  const pendentesDo = (periodo: Periodo) => doPeriodo(periodo).filter((tarefa) => !tarefa.concluida).length
  const contagem = (valor: Filtro) => (valor === 'habitos' ? habitos.length : pendentesDo(valor))

  const daVez = filtro === 'habitos' ? [] : doPeriodo(filtro)
  const pendentes = daVez.filter((tarefa) => !tarefa.concluida)
  const concluidas = daVez.filter((tarefa) => tarefa.concluida)

  return (
    <Page className="!bg-fundo">
      <header className="sticky top-0 z-20 bg-fundo">
        <div className="mx-auto max-w-md px-5 pt-3">
          <h1 className="titulo text-[26px] leading-8 font-bold text-texto">Hoje</h1>
          <p className="text-sm text-texto-suave first-letter:uppercase">{dataDeHoje.format(agora)}</p>
        </div>
        <nav aria-label="Filtrar por período" className="mx-auto max-w-md">
          <ul className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
            {FILTROS.map(({ valor, nome }) => {
              const ativo = filtro === valor
              return (
                <li key={valor} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={ativo}
                    onClick={() => setFiltro(valor)}
                    className={`h-10 rounded-full px-4 text-sm font-medium transition-colors ${
                      ativo
                        ? 'bg-primaria text-white'
                        : 'border border-borda bg-cartao text-texto-suave hover:bg-recuo'
                    }`}
                  >
                    {nome}
                    {!carregando && <span className={ativo ? 'text-white/80' : 'text-texto-apoio'}> {contagem(valor)}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-md space-y-4 px-5 pt-1 pb-28">
        {carregando ? (
          <div className="flex justify-center py-12">
            <Preloader />
          </div>
        ) : filtro === 'habitos' ? (
          <ListaDeHabitos habitos={habitos} />
        ) : (
          <>
            {filtro === 'hoje' && daVez.length > 0 && <Progresso feitas={concluidas.length} total={daVez.length} />}

            {pendentes.length === 0 && concluidas.length === 0 ? (
              <Vazio filtro={filtro} aoVerSemana={() => setFiltro('esta_semana')} aoCapturar={() => aoNavegar('Capturar')} />
            ) : (
              <ul className="space-y-2.5">
                {pendentes.map((tarefa) => (
                  <CartaoDaTarefa
                    key={tarefa.id}
                    tarefa={tarefa}
                    aoAlternar={() => alternarConclusao(tarefa)}
                    aoMover={() => setMovendo(tarefa)}
                  />
                ))}
              </ul>
            )}

            {concluidas.length > 0 && (
              <section aria-labelledby="titulo-concluidas" className="space-y-2.5 pt-2">
                <h2 id="titulo-concluidas" className="px-1 text-sm font-medium text-texto-suave">
                  Concluídas hoje
                </h2>
                <ul className="space-y-2.5">
                  {concluidas.map((tarefa) => (
                    <CartaoDaTarefa key={tarefa.id} tarefa={tarefa} aoAlternar={() => alternarConclusao(tarefa)} />
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        <div className="pt-4">
          <Botao variante="texto" disabled className="w-full border border-dashed border-borda">
            <Icone nome="date_range" className="h-5 w-5" />
            Revisão semanal · em breve
          </Botao>
        </div>
      </main>

      <BarraDeNavegacao ativa="Hoje" aoNavegar={aoNavegar} />

      <Actions opened={Boolean(movendo)} onBackdropClick={() => setMovendo(null)}>
        <ActionsGroup>
          <ActionsLabel>Mover “{movendo?.titulo}” para</ActionsLabel>
          {PERIODOS.map((periodo) => (
            <ActionsButton
              key={periodo}
              bold={movendo?.periodo === periodo}
              onClick={() => movendo && mover(movendo, periodo)}
            >
              {NOMES_DOS_PERIODOS[periodo]}
              {movendo?.periodo === periodo && ' (atual)'}
            </ActionsButton>
          ))}
        </ActionsGroup>
      </Actions>

      <Toast position="center" opened={Boolean(aviso)}>
        {aviso}
      </Toast>
    </Page>
  )
}

function Progresso({ feitas, total }: { feitas: number; total: number }) {
  return (
    <section className="rounded-2xl border border-borda/40 bg-cartao p-4 shadow-suave">
      <div className="mb-2 flex items-baseline justify-between">
        <p className="text-[15px] font-semibold text-texto">
          {feitas === total ? 'Dia concluído' : `${feitas} de ${total} feitas`}
        </p>
        <p className="text-xs font-semibold text-primaria-forte">{Math.round((feitas / total) * 100)}%</p>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-recuo-forte"
        role="progressbar"
        aria-label="Tarefas de hoje concluídas"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={feitas}
      >
        <div
          className="h-full rounded-full bg-primaria transition-all duration-500"
          style={{ width: `${(feitas / total) * 100}%` }}
        />
      </div>
    </section>
  )
}

function Detalhe({ icone, texto }: { icone: NomeDoIcone; texto: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px] text-texto-suave">
      <Icone nome={icone} className="h-3.5 w-3.5" />
      {texto}
    </span>
  )
}

function CartaoDaTarefa({
  tarefa,
  aoAlternar,
  aoMover,
}: {
  tarefa: Tarefa
  aoAlternar: () => void
  aoMover?: () => void
}) {
  const prioridade = resumoDaPrioridade(tarefa.importancia, tarefa.urgencia)
  return (
    <li
      className={`flex items-start gap-1 rounded-2xl border border-borda/40 bg-cartao py-2 pr-1 pl-1 ${
        tarefa.concluida ? 'opacity-70' : ''
      }`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={tarefa.concluida}
        aria-label={tarefa.concluida ? `Desfazer conclusão de "${tarefa.titulo}"` : `Concluir "${tarefa.titulo}"`}
        onClick={aoAlternar}
        className="flex h-12 w-12 shrink-0 items-center justify-center"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-lg border-2 transition-colors ${
            tarefa.concluida ? 'border-tipo-on-habito bg-tipo-on-habito text-white' : 'border-borda-campo'
          }`}
        >
          {tarefa.concluida && <Icone nome="check" className="h-4 w-4" />}
        </span>
      </button>

      <div className="min-w-0 flex-1 space-y-1.5 py-2.5">
        <p
          className={`text-[15px] leading-snug font-semibold ${
            tarefa.concluida ? 'text-texto-suave line-through' : 'text-texto'
          }`}
        >
          {tarefa.titulo}
        </p>
        {!tarefa.concluida && (
          <>
            {tarefa.motivo && <p className="text-sm text-texto-suave">{tarefa.motivo}</p>}
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {tarefa.projeto && <Detalhe icone="folder" texto={tarefa.projeto} />}
              {prioridade && <Detalhe icone="flag" texto={prioridade} />}
              {tarefa.duracao_minutos && <Detalhe icone="schedule" texto={`${tarefa.duracao_minutos} min`} />}
            </div>
          </>
        )}
      </div>

      {aoMover && (
        <button
          type="button"
          aria-label={`Mover "${tarefa.titulo}" para outro período`}
          onClick={aoMover}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-texto-apoio transition-colors hover:bg-recuo"
        >
          <Icone nome="event_upcoming" className="h-5 w-5" />
        </button>
      )}
    </li>
  )
}

function Vazio({
  filtro,
  aoVerSemana,
  aoCapturar,
}: {
  filtro: Periodo
  aoVerSemana: () => void
  aoCapturar: () => void
}) {
  return (
    <div className="rounded-2xl border border-dashed border-borda bg-cartao/60 px-6 py-8 text-center">
      <p className="titulo text-lg font-semibold text-texto">
        {filtro === 'hoje' ? 'Nada marcado para hoje' : `Nada em “${NOMES_DOS_PERIODOS[filtro]}”`}
      </p>
      <p className="mt-1 text-sm text-texto-suave">
        {filtro === 'hoje'
          ? 'Traga uma tarefa da semana para cá, ou organize ideias novas.'
          : 'As tarefas aparecem aqui depois que você aceita as sugestões do assistente.'}
      </p>
      <div className="mt-5 flex flex-col gap-2">
        {filtro === 'hoje' && (
          <Botao variante="suave" onClick={aoVerSemana}>
            Ver esta semana
          </Botao>
        )}
        <Botao variante="texto" className="!text-primaria-forte" onClick={aoCapturar}>
          Ir para a captura
        </Botao>
      </div>
    </div>
  )
}

function ListaDeHabitos({ habitos }: { habitos: Habito[] }) {
  if (habitos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-borda bg-cartao/60 px-6 py-8 text-center">
        <p className="titulo text-lg font-semibold text-texto">Nenhum hábito ainda</p>
        <p className="mt-1 text-sm text-texto-suave">Quando o assistente sugerir um hábito e você aceitar, ele aparece aqui.</p>
      </div>
    )
  }
  return (
    <>
      <p className="rounded-2xl bg-recuo px-4 py-3 text-sm text-texto-suave">
        Por enquanto os hábitos ficam só para consulta. Marcar o hábito do dia chega com a próxima etapa.
      </p>
      <ul className="space-y-2.5">
        {habitos.map((habito) => (
          <li key={habito.id} className="flex items-start gap-3 rounded-2xl border border-borda/40 bg-cartao p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tipo-habito text-tipo-on-habito">
              <Icone nome="repeat" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-texto">{habito.titulo}</p>
              {habito.motivo && <p className="mt-0.5 text-sm text-texto-suave">{habito.motivo}</p>}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
