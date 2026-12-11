import { useState, type FormEvent } from 'react'
import { Sheet } from 'konsta/react'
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
import { Botao } from './Botao'
import { Campo, CampoDeEscolha, CampoDeTexto } from './Campo'
import { CORES_DOS_TIPOS } from './coresDosTipos'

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
      className="max-h-[90vh] overflow-y-auto rounded-t-3xl !bg-cartao pb-safe"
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
  const temPrazo = campos.tipo === 'tarefa' || campos.tipo === 'projeto'

  return (
    <form onSubmit={salvar} className="mx-auto max-w-md px-5 pt-3 pb-6">
      <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-borda" />
      <div className="mb-4 flex items-center justify-between">
        <h2 className="titulo text-[22px] leading-7 font-bold text-texto">{titulo}</h2>
        <Botao variante="texto" onClick={aoFechar}>
          Cancelar
        </Botao>
      </div>

      <fieldset className="mb-5">
        <legend className="mb-2 text-sm font-medium text-texto-suave">Vai virar</legend>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(NOMES_DOS_TIPOS) as Tipo[]).map((tipo) => {
            const ativo = campos.tipo === tipo
            return (
              <button
                key={tipo}
                type="button"
                aria-pressed={ativo}
                onClick={() => mudar('tipo', tipo)}
                className={`h-12 rounded-xl border text-sm font-semibold transition-colors ${
                  ativo ? `${CORES_DOS_TIPOS[tipo]} border-current` : 'border-borda bg-cartao text-texto-suave'
                }`}
              >
                {NOMES_DOS_TIPOS[tipo]}
              </button>
            )
          })}
        </div>
        {erroDo('tipo') && <p className="mt-2 text-sm text-erro">{erroDo('tipo')}</p>}
      </fieldset>

      <div className="space-y-4">
        {!ehAlgumDia && (
          <Campo
            rotulo={campos.tipo === 'habito' ? 'O que repetir' : 'Próxima ação'}
            type="text"
            value={campos.proxima_acao}
            onChange={(e) => mudar('proxima_acao', e.target.value)}
            ajuda="Comece com um verbo"
            erro={erroDo('proxima_acao')}
          />
        )}
        {campos.tipo === 'projeto' && (
          <CampoDeTexto
            rotulo="Etapas"
            rows={4}
            value={etapas}
            onChange={(e) => setEtapas(e.target.value)}
            ajuda="Uma etapa por linha"
            erro={erroDo('subtarefas')}
          />
        )}
        {temPrazo && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <CampoDeEscolha
                rotulo="Importância"
                value={campos.importancia}
                onChange={(e) => mudar('importancia', e.target.value as Importancia | '')}
              >
                <option value="">Sem definir</option>
                {(Object.keys(NOMES_DAS_IMPORTANCIAS) as Importancia[]).map((valor) => (
                  <option key={valor} value={valor}>
                    {NOMES_DAS_IMPORTANCIAS[valor]}
                  </option>
                ))}
              </CampoDeEscolha>
              <CampoDeEscolha
                rotulo="Urgência"
                value={campos.urgencia}
                onChange={(e) => mudar('urgencia', e.target.value as Urgencia | '')}
              >
                <option value="">Sem definir</option>
                <option value="urgente">Urgente</option>
                <option value="nao_urgente">Pode esperar</option>
              </CampoDeEscolha>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <CampoDeEscolha
                rotulo="Quando"
                value={campos.periodo}
                onChange={(e) => mudar('periodo', e.target.value as Periodo | '')}
              >
                {(Object.keys(NOMES_DOS_PERIODOS) as Periodo[]).map((valor) => (
                  <option key={valor} value={valor}>
                    {NOMES_DOS_PERIODOS[valor]}
                  </option>
                ))}
              </CampoDeEscolha>
              <Campo
                rotulo="Minutos"
                type="number"
                inputMode="numeric"
                min={1}
                value={campos.duracao_minutos ?? ''}
                onChange={(e) => mudar('duracao_minutos', e.target.value ? Number(e.target.value) : null)}
                erro={erroDo('duracao_minutos')}
              />
            </div>
          </>
        )}
        {!ehAlgumDia && (
          <Campo
            rotulo="Por que importa"
            type="text"
            value={campos.motivo}
            onChange={(e) => mudar('motivo', e.target.value)}
          />
        )}
      </div>

      <Botao type="submit" disabled={enviando} className="mt-6 w-full">
        Salvar e aceitar
      </Botao>
    </form>
  )
}
