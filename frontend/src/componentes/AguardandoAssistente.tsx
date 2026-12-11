import { Page } from 'konsta/react'
import ilustracao from '../assets/mente-organizando.webp'
import { Icone } from './Icone'

/**
 * Tela de espera enquanto o assistente organiza as ideias (UC03).
 *
 * A API faz um único pedido ao assistente e não sabe em que ponto ele
 * está, então a barra não mostra porcentagem: ela só indica que algo está
 * acontecendo. O texto lembra que nada muda sem a confirmação (UC04).
 */

export function AguardandoAssistente({ quantidade }: { quantidade?: number }) {
  return (
    <Page className="!bg-fundo">
      <main
        aria-busy="true"
        aria-live="polite"
        className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-5 py-8 text-center"
      >
        <img
          src={ilustracao}
          alt=""
          width={640}
          height={533}
          className="ilustracao flutuar mb-6 h-auto w-64"
        />
        <h1 className="titulo text-[26px] leading-8 font-bold text-texto">Organizando suas ideias…</h1>
        <p className="mx-auto mt-2 max-w-xs text-sm text-texto-suave">
          {quantidade === undefined
            ? 'O assistente está lendo suas ideias.'
            : quantidade === 1
              ? 'O assistente está lendo 1 ideia.'
              : `O assistente está lendo ${quantidade} ideias.`}{' '}
          Em seguida você revisa cada sugestão.
        </p>

        <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-recuo-forte" role="progressbar" aria-label="Organizando">
          <div className="barra-indeterminada h-full w-1/3 rounded-full bg-primaria" />
        </div>

        <p className="mt-6 flex items-center gap-2 rounded-2xl text-left border border-borda/40 bg-cartao px-4 py-3 text-sm text-texto-suave">
          <Icone nome="help" className="h-5 w-5 shrink-0 text-primaria-forte" />
          Nada entra nas suas listas sem o seu OK.
        </p>
      </main>
    </Page>
  )
}
