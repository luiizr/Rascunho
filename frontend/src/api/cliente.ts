/**
 * Cliente HTTP da API.
 *
 * Todas as chamadas usam caminhos relativos (/api/...). Em desenvolvimento
 * o Vite repassa para o Django local; em produção, a Vercel repassa para
 * o projeto da API. Por isso o cookie de sessão funciona sem CORS.
 */

const METODOS_QUE_ALTERAM = ['POST', 'PUT', 'PATCH', 'DELETE']

function lerCookie(nome: string): string | undefined {
  return document.cookie
    .split('; ')
    .find((par) => par.startsWith(`${nome}=`))
    ?.split('=')[1]
}

export class ErroDaApi extends Error {
  readonly status: number

  constructor(status: number, mensagem: string) {
    super(mensagem)
    this.status = status
  }
}

/** Pede ao Django o cookie CSRF. Chamada uma vez quando o app abre. */
export async function prepararCsrf(): Promise<void> {
  await fetch('/api/sessao/csrf/', { credentials: 'same-origin' })
}

export async function requisicao<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const metodo = (opcoes.method ?? 'GET').toUpperCase()
  const cabecalhos = new Headers(opcoes.headers)

  if (opcoes.body && !cabecalhos.has('Content-Type')) {
    cabecalhos.set('Content-Type', 'application/json')
  }

  // O Django recusa envios sem o token CSRF que ele mesmo gravou no cookie.
  if (METODOS_QUE_ALTERAM.includes(metodo)) {
    const token = lerCookie('csrftoken')
    if (token) cabecalhos.set('X-CSRFToken', token)
  }

  const resposta = await fetch(`/api${caminho}`, {
    ...opcoes,
    method: metodo,
    headers: cabecalhos,
    credentials: 'same-origin',
  })

  if (!resposta.ok) {
    throw new ErroDaApi(resposta.status, `A API respondeu com status ${resposta.status}.`)
  }

  if (resposta.status === 204) return undefined as T
  return (await resposta.json()) as T
}
