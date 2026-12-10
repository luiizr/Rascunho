import { useState, type FormEvent } from 'react'
import { Block, Button, List, ListInput, Segmented, SegmentedButton, Sheet } from 'konsta/react'
import type { ErrosPorCampo } from '../api/cliente'
import {
  NOMES_DAS_IMPORTANCIAS,
  NOMES_DOS_PERIODOS,
  NOMES_DOS_TIPOS,
  type CamposDaSugestao,
  type Importancia,
  type Periodo,
  type Tipo,
  type Urgencia,
} from '../api/sugestoes'

/**
 * Formulário para mudar uma sugestão antes de aceitar (UC04, extensão 2a)
 * ou para organizar sozinho no lugar de responder ao assistente (1a2).
 */

type Props = {
  aberto: boolean
  titulo: string
  inicial: CamposDaSugestao
  erros: ErrosPorCampo
  enviando: boolean
  aoSalvar: (campos: CamposDaSugestao) => void
  aoFechar: () => void
}

export function EditorDeSugestao(props: Props) {
  // A chave recria o formulário a cada abertura, com os valores da sugestão.
  return (
    <Sheet
      className="max-h-[90vh] overflow-y-auto pb-safe"
      opened={props.aberto}
      onBackdropClick={props.aoFechar}
    >
      {props.aberto && <Formulario key={props.titulo} {...props} />}
    </Sheet>
  )
}

function Formulario({ titulo, inicial, erros, enviando, aoSalvar, aoFechar }: Props) {
  const [campos, setCampos] = useState(inicial)
  const [etapas, setEtapas] = useState(inicial.subtarefas.join('\n'))

  const mudar = <C extends keyof CamposDaSugestao>(campo: C, valor: CamposDaSugestao[C]) =>
    setCampos((atuais) => ({ ...atuais, [campo]: valor }))

  const erroDo = (campo: string) => erros[campo]?.join(' ') || undefined

  function salvar(evento: FormEvent) {
    evento.preventDefault()
    aoSalvar({
      ...campos,
      subtarefas:
        campos.tipo === 'projeto'
          ? etapas
              .split('\n')
              .map((etapa) => etapa.trim())
              .filter(Boolean)
          : [],
    })
  }

  const ehAlgumDia = campos.tipo === 'algum_dia'

  return (
    <form onSubmit={salvar}>
      <Block className="!mb-2 flex items-center justify-between">
        <h2 className="text-xl">{titulo}</h2>
        <Button clear inline type="button" onClick={aoFechar}>
          Cancelar
        </Button>
      </Block>

      <Block className="!my-2">
        <p className="mb-2 text-sm text-md-light-on-surface-variant">Vai virar</p>
        <Segmented outline rounded>
          {(Object.keys(NOMES_DOS_TIPOS) as Tipo[]).map((tipo) => (
            <SegmentedButton
              key={tipo}
              type="button"
              active={campos.tipo === tipo}
              onClick={() => mudar('tipo', tipo)}
              className="text-xs"
            >
              {NOMES_DOS_TIPOS[tipo]}
            </SegmentedButton>
          ))}
        </Segmented>
        {erroDo('tipo') && <p className="mt-2 text-sm text-rascunho-on-error-container">{erroDo('tipo')}</p>}
      </Block>

      <List>
        {!ehAlgumDia && (
          <ListInput
            outline
            label={campos.tipo === 'habito' ? 'O que repetir' : 'Próxima ação'}
            type="text"
            value={campos.proxima_acao}
            onChange={(e) => mudar('proxima_acao', e.target.value)}
            info="Comece com um verbo"
            error={erroDo('proxima_acao')}
          />
        )}
        {campos.tipo === 'projeto' && (
          <ListInput
            outline
            label="Etapas"
            type="textarea"
            inputClassName="!h-24 resize-none"
            value={etapas}
            onChange={(e) => setEtapas(e.target.value)}
            info="Uma etapa por linha"
            error={erroDo('subtarefas')}
          />
        )}
        {(campos.tipo === 'tarefa' || campos.tipo === 'projeto') && (
          <>
            <ListInput
              outline
              label="Importância"
              type="select"
              dropdown
              value={campos.importancia}
              onChange={(e) => mudar('importancia', e.target.value as Importancia | '')}
            >
              <option value="">Sem definir</option>
              {(Object.keys(NOMES_DAS_IMPORTANCIAS) as Importancia[]).map((valor) => (
                <option key={valor} value={valor}>
                  {NOMES_DAS_IMPORTANCIAS[valor]}
                </option>
              ))}
            </ListInput>
            <ListInput
              outline
              label="Urgência"
              type="select"
              dropdown
              value={campos.urgencia}
              onChange={(e) => mudar('urgencia', e.target.value as Urgencia | '')}
            >
              <option value="">Sem definir</option>
              <option value="urgente">Urgente</option>
              <option value="nao_urgente">Pode esperar</option>
            </ListInput>
            <ListInput
              outline
              label="Quando"
              type="select"
              dropdown
              value={campos.periodo}
              onChange={(e) => mudar('periodo', e.target.value as Periodo | '')}
            >
              {(Object.keys(NOMES_DOS_PERIODOS) as Periodo[]).map((valor) => (
                <option key={valor} value={valor}>
                  {NOMES_DOS_PERIODOS[valor]}
                </option>
              ))}
            </ListInput>
            <ListInput
              outline
              label="Duração (minutos)"
              type="number"
              inputMode="numeric"
              value={campos.duracao_minutos ?? ''}
              onChange={(e) => mudar('duracao_minutos', e.target.value ? Number(e.target.value) : null)}
              error={erroDo('duracao_minutos')}
            />
          </>
        )}
        {!ehAlgumDia && (
          <ListInput
            outline
            label="Por que importa"
            type="text"
            value={campos.motivo}
            onChange={(e) => mudar('motivo', e.target.value)}
          />
        )}
      </List>

      <Block>
        <Button large rounded type="submit" disabled={enviando}>
          Salvar e aceitar
        </Button>
      </Block>
    </form>
  )
}
