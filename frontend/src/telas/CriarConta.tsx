import { useState, type FormEvent } from 'react'
import { Page, Preloader } from 'konsta/react'
import { ErroDaApi, type ErrosPorCampo } from '../api/cliente'
import { criarConta, type Usuario } from '../api/sessao'
import { Botao } from '../componentes/Botao'
import { Campo } from '../componentes/Campo'
import { Icone } from '../componentes/Icone'

/** UC13 – Criar uma conta (docs/casos-de-uso/uc13-criar-conta.md). */

type Props = {
  aoCriar: (usuario: Usuario) => void
  aoVoltar: () => void
}

export function CriarConta({ aoCriar, aoVoltar }: Props) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [erros, setErros] = useState<ErrosPorCampo>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErros({})
    setErroGeral('')
    // A confirmação só existe aqui na tela: ela evita criar a conta com um
    // erro de digitação na senha, já que ainda não há como recuperá-la.
    if (senha !== confirmacao) {
      setErros({ confirmacao: ['As senhas não são iguais.'] })
      setConfirmacao('')
      return
    }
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
      setConfirmacao('')
    } finally {
      setEnviando(false)
    }
  }

  const erroDo = (campo: string) => erros[campo]?.join(' ') || undefined

  return (
    <Page className="!bg-fundo">
      <header className="mx-auto flex max-w-md items-center gap-2 px-3 py-3">
        <button
          type="button"
          aria-label="Voltar para entrar"
          className="flex h-12 w-12 items-center justify-center rounded-xl text-texto-suave transition-colors hover:bg-recuo"
          onClick={aoVoltar}
        >
          <Icone nome="arrow_back" />
        </button>
        <h1 className="titulo text-[22px] leading-7 font-bold text-texto">Criar conta</h1>
      </header>

      <main className="mx-auto max-w-md px-5 pb-10">
        <p className="mb-5 text-texto-suave">Leva menos de um minuto. Depois é só começar a anotar.</p>

        <form onSubmit={enviar} className="space-y-4 rounded-2xl border border-borda/50 bg-cartao p-5 shadow-suave">
          <Campo
            rotulo="Nome"
            type="text"
            autoComplete="name"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            erro={erroDo('nome')}
          />
          <Campo
            rotulo="E-mail"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            erro={erroDo('email')}
          />
          <Campo
            rotulo="Senha"
            type="password"
            autoComplete="new-password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            ajuda="Pelo menos 8 caracteres, sem ser parecida com o nome ou o e-mail"
            erro={erroDo('senha')}
          />
          <Campo
            rotulo="Confirmar senha"
            type="password"
            autoComplete="new-password"
            required
            value={confirmacao}
            onChange={(e) => setConfirmacao(e.target.value)}
            erro={erroDo('confirmacao')}
          />

          {erroGeral && (
            <p role="alert" className="rounded-xl bg-erro-suave px-4 py-3 text-sm text-erro">
              {erroGeral}
            </p>
          )}

          <Botao type="submit" disabled={enviando} className="w-full">
            {enviando ? <Preloader className="h-5 w-5 !text-white" /> : 'Criar conta'}
          </Botao>
        </form>
      </main>
    </Page>
  )
}
