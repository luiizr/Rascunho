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

/** Erros por campo, no formato do Django REST Framework: { campo: ["mensagem"] }. */
export type ErrosPorCampo = Record<string, string[]>

export class ErroDaApi extends Error {
  readonly status: number
  readonly campos: ErrosPorCampo

  constructor(status: number, mensagem: string, campos: ErrosPorCampo = {}) {
    super(mensagem)
    this.status = status
    this.campos = campos
  }
}

/** Monta uma mensagem legível a partir da resposta de erro da API. */
async function erroDaResposta(resposta: Response): Promise<ErroDaApi> {
  if (resposta.status === 429) {
    return new ErroDaApi(429, 'Muitas tentativas seguidas. Espere um pouco e tente de novo.')
  }

  let corpo: unknown = null
  try {
    corpo = await resposta.json()
  } catch {
    // Resposta sem JSON (por exemplo, uma página de erro do servidor).
  }

  if (corpo && typeof corpo === 'object') {
    const { detalhe, detail, ...resto } = corpo as Record<string, unknown>
    const campos: ErrosPorCampo = {}
    for (const [campo, valor] of Object.entries(resto)) {
      campos[campo] = Array.isArray(valor) ? valor.map(String) : [String(valor)]
    }
    const mensagem = detalhe ?? detail ?? Object.values(campos)[0]?.[0]
    if (mensagem) return new ErroDaApi(resposta.status, String(mensagem), campos)
  }

  return new ErroDaApi(resposta.status, 'Algo deu errado. Tente de novo.')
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

  let resposta: Response
  try {
    resposta = await fetch(`/api${caminho}`, {
      ...opcoes,
      method: metodo,
      headers: cabecalhos,
      credentials: 'same-origin',
    })
  } catch {
    throw new ErroDaApi(0, 'Sem conexão. Confira a internet e tente de novo.')
  }

  if (!resposta.ok) throw await erroDaResposta(resposta)

  if (resposta.status === 204) return undefined as T
  return (await resposta.json()) as T
}
