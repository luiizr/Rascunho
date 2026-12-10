import { requisicao } from './cliente'

/** UC01 (entrar) e UC13 (criar conta). */

export type Usuario = {
  nome: string
  email: string
}

type Sessao = { autenticado: false } | { autenticado: true; usuario: Usuario }

export async function obterSessao(): Promise<Usuario | null> {
  const sessao = await requisicao<Sessao>('/sessao/')
  return sessao.autenticado ? sessao.usuario : null
}

export async function entrar(email: string, senha: string): Promise<Usuario> {
  const sessao = await requisicao<Sessao>('/sessao/', {
    method: 'POST',
    body: JSON.stringify({ email, senha }),
  })
  return (sessao as { usuario: Usuario }).usuario
}

export async function criarConta(nome: string, email: string, senha: string): Promise<Usuario> {
  const sessao = await requisicao<Sessao>('/contas/', {
    method: 'POST',
    body: JSON.stringify({ nome, email, senha }),
  })
  return (sessao as { usuario: Usuario }).usuario
}

export async function sair(): Promise<void> {
  await requisicao<void>('/sessao/', { method: 'DELETE' })
}
