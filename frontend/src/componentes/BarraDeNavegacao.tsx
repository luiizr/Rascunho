import { Icone, type NomeDoIcone } from './Icone'

/**
 * Barra inferior com os quatro destinos do app (docs/design.md, seção 8).
 * Por enquanto só a captura existe; as outras abas chegam com UC05, UC06,
 * UC09 e UC12 e, até lá, aparecem desativadas.
 */

const ABAS: { nome: string; icone: NomeDoIcone; iconeAtivo: NomeDoIcone; pronta: boolean }[] = [
  { nome: 'Capturar', icone: 'edit_note', iconeAtivo: 'edit_note-fill', pronta: true },
  { nome: 'Hoje', icone: 'today', iconeAtivo: 'today', pronta: false },
  { nome: 'Semana', icone: 'date_range', iconeAtivo: 'date_range', pronta: false },
  { nome: 'Caderno', icone: 'menu_book', iconeAtivo: 'menu_book', pronta: false },
]

export function BarraDeNavegacao({ ativa }: { ativa: string }) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-0 z-30 w-full border-t border-borda/40 bg-cartao pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto flex max-w-md justify-around px-2 py-2">
        {ABAS.map((aba) => {
          const ehAtiva = aba.nome === ativa
          return (
            <li key={aba.nome}>
              <button
                type="button"
                disabled={!aba.pronta}
                aria-current={ehAtiva ? 'page' : undefined}
                title={aba.pronta ? undefined : 'Em breve'}
                className={`flex min-h-12 min-w-16 flex-col items-center justify-center rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  ehAtiva ? 'bg-primaria-suave text-primaria-forte' : 'text-texto-suave disabled:opacity-60'
                }`}
              >
                <Icone nome={ehAtiva ? aba.iconeAtivo : aba.icone} className="h-[22px] w-[22px]" />
                <span className="mt-0.5">{aba.nome}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
