import { useState, type FormEvent } from 'react'
import { Page, Preloader } from 'konsta/react'
import { ErroDaApi } from '../api/cliente'
import { entrar, type Usuario } from '../api/sessao'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { Icone } from '../componentes/Icone'

/** UC01 – Entrar no app (docs/casos-de-uso/uc01-entrar.md). */

type Props = {
  aoEntrar: (usuario: Usuario) => void
  aoPedirCadastro: () => void
}

export function Entrar({ aoEntrar, aoPedirCadastro }: Props) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      aoEntrar(await entrar(email.trim(), senha))
    } catch (falha) {
      setErro(falha instanceof ErroDaApi ? falha.message : 'Não foi possível entrar. Tente de novo.')
      setSenha('')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Page className="!bg-fundo">
      <main className="mx-auto flex min-h-full max-w-md flex-col justify-center px-5 py-10">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primaria-suave text-primaria-forte">
            <Icone nome="stylus_note" className="h-7 w-7" />
          </span>
          <h1 className="titulo text-[32px] leading-10 font-bold text-texto">Rascunho</h1>
          <p className="mt-1 text-texto-suave">Tire as ideias da cabeça.</p>
        </div>

        <form onSubmit={enviar} className="space-y-4 rounded-2xl border border-borda/50 bg-cartao p-5 shadow-suave">
          <Campo
            rotulo="E-mail"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Campo
            rotulo="Senha"
            type="password"
            autoComplete="current-password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            erro={erro || undefined}
          />
          <Botao type="submit" disabled={enviando} className="w-full">
            {enviando ? <Preloader className="h-5 w-5 !text-white" /> : 'Entrar'}
          </Botao>
        </form>

        <Botao variante="texto" className="mt-4 w-full !text-primaria-forte" onClick={aoPedirCadastro}>
          Ainda não tenho conta
        </Botao>
      </main>
    </Page>
  )
}
