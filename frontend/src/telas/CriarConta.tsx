import { useState, type FormEvent } from 'react'
import { Block, Button, List, ListInput, Navbar, NavbarBackLink, Page, Preloader } from 'konsta/react'
import { ErroDaApi, type ErrosPorCampo } from '../api/cliente'
import { criarConta, type Usuario } from '../api/sessao'

/** UC13 – Criar uma conta (docs/casos-de-uso/uc13-criar-conta.md). */

type Props = {
  aoCriar: (usuario: Usuario) => void
  aoVoltar: () => void
}

export function CriarConta({ aoCriar, aoVoltar }: Props) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erros, setErros] = useState<ErrosPorCampo>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErros({})
    setErroGeral('')
    setEnviando(true)
    try {
      aoCriar(await criarConta(nome.trim(), email.trim(), senha))
    } catch (falha) {
      if (falha instanceof ErroDaApi && Object.keys(falha.campos).length > 0) {
        setErros(falha.campos)
      } else {
        setErroGeral(falha instanceof ErroDaApi ? falha.message : 'Não foi possível criar a conta.')
      }
      // Por segurança, a senha não fica no formulário depois de um erro.
      setSenha('')
    } finally {
      setEnviando(false)
    }
  }

  const erroDo = (campo: string) => erros[campo]?.join(' ') || undefined

  return (
    <Page>
      <Navbar title="Criar conta" left={<NavbarBackLink onClick={aoVoltar} text="Voltar" />} />

      <form onSubmit={enviar}>
        <List>
          <ListInput
            outline
            label="Nome"
            type="text"
            autoComplete="name"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            error={erroDo('nome')}
          />
          <ListInput
            outline
            label="E-mail"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={erroDo('email')}
          />
          <ListInput
            outline
            label="Senha"
            type="password"
            autoComplete="new-password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            info="Pelo menos 8 caracteres, sem ser parecida com o nome ou o e-mail"
            error={erroDo('senha')}
          />
        </List>

        {erroGeral && <Block className="text-sm text-rascunho-on-error-container">{erroGeral}</Block>}

        <Block>
          <Button large rounded type="submit" disabled={enviando}>
            {enviando ? <Preloader className="h-5 w-5" /> : 'Criar conta'}
          </Button>
        </Block>
      </form>
    </Page>
  )
}
