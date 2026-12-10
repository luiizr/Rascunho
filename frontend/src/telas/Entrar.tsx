import { useState, type FormEvent } from 'react'
import { Block, Button, List, ListInput, Page, Preloader } from 'konsta/react'
import { ErroDaApi } from '../api/cliente'
import { entrar, type Usuario } from '../api/sessao'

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
    <Page className="flex flex-col justify-center">
      <Block className="text-center">
        <h1 className="text-3xl">Rascunho</h1>
        <p className="mt-2 text-md-light-on-surface-variant">Tire as ideias da cabeça.</p>
      </Block>

      <form onSubmit={enviar}>
        <List>
          <ListInput
            outline
            label="E-mail"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <ListInput
            outline
            label="Senha"
            type="password"
            autoComplete="current-password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            error={erro || undefined}
          />
        </List>

        <Block className="space-y-3">
          <Button large rounded type="submit" disabled={enviando}>
            {enviando ? <Preloader className="h-5 w-5" /> : 'Entrar'}
          </Button>
          <Button large rounded clear type="button" onClick={aoPedirCadastro}>
            Criar conta
          </Button>
        </Block>
      </form>
    </Page>
  )
}
