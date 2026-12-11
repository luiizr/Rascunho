import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

/**
 * Campo de formulário com rótulo em cima, texto de ajuda e mensagem de erro.
 *
 * O rótulo fica sempre visível (não some ao digitar) e o erro é ligado ao
 * campo por aria-describedby, para que leitores de tela o anunciem.
 */

const ESTILO_DO_CAMPO =
  'w-full rounded-xl border border-borda-campo bg-cartao px-4 text-base text-texto placeholder:text-texto-apoio transition-colors focus:border-primaria focus:ring-2 focus:ring-primaria/20 focus:outline-none aria-invalid:border-erro'

type Base = {
  rotulo: string
  ajuda?: string
  erro?: string
}

function Moldura({ id, rotulo, ajuda, erro, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-texto-suave">
        {rotulo}
      </label>
      {children}
      {erro ? (
        <p id={`${id}-nota`} className="text-sm text-erro">
          {erro}
        </p>
      ) : (
        ajuda && (
          <p id={`${id}-nota`} className="text-sm text-texto-apoio">
            {ajuda}
          </p>
        )
      )}
    </div>
  )
}

function atributosDeAcessibilidade(id: string, { ajuda, erro }: Base) {
  return {
    id,
    'aria-invalid': erro ? true : undefined,
    'aria-describedby': erro || ajuda ? `${id}-nota` : undefined,
  }
}

export function Campo({ rotulo, ajuda, erro, className = '', ...resto }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Moldura id={id} rotulo={rotulo} ajuda={ajuda} erro={erro}>
      <input
        className={`${ESTILO_DO_CAMPO} h-12 ${className}`}
        {...atributosDeAcessibilidade(id, { rotulo, ajuda, erro })}
        {...resto}
      />
    </Moldura>
  )
}

export function CampoDeTexto({
  rotulo,
  ajuda,
  erro,
  className = '',
  ...resto
}: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Moldura id={id} rotulo={rotulo} ajuda={ajuda} erro={erro}>
      <textarea
        className={`${ESTILO_DO_CAMPO} resize-none py-3 ${className}`}
        {...atributosDeAcessibilidade(id, { rotulo, ajuda, erro })}
        {...resto}
      />
    </Moldura>
  )
}

export function CampoDeEscolha({
  rotulo,
  ajuda,
  erro,
  className = '',
  ...resto
}: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Moldura id={id} rotulo={rotulo} ajuda={ajuda} erro={erro}>
      <select
        className={`${ESTILO_DO_CAMPO} h-12 ${className}`}
        {...atributosDeAcessibilidade(id, { rotulo, ajuda, erro })}
        {...resto}
      />
    </Moldura>
  )
}
