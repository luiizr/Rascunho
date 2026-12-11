import { useEffect, useState } from 'react'
import { App as AppKonsta, Page, Preloader } from 'konsta/react'
import { prepararCsrf } from './api/cliente'
import { obterSessao, sair, type Usuario } from './api/sessao'
import type { Aba } from './componentes/BarraDeNavegacao'
import { Captura } from './telas/Captura'
import { CriarConta } from './telas/CriarConta'
import { Entrar } from './telas/Entrar'
import { Hoje } from './telas/Hoje'
import { Revisao } from './telas/Revisao'

/**
 * Raiz do app. Ao abrir, pergunta à API se já existe sessão (UC01):
 * com sessão, vai direto para a captura; sem sessão, mostra a tela de
 * entrar, que leva ao cadastro (UC13) quando a pessoa ainda não tem conta.
 */

type Estado =
  | { tela: 'verificando' }
  | { tela: 'entrar' }
  | { tela: 'criarConta' }
  | { tela: 'captura'; usuario: Usuario }
  | { tela: 'revisao'; usuario: Usuario }
  | { tela: 'hoje'; usuario: Usuario }

export default function App() {
  const [estado, setEstado] = useState<Estado>({ tela: 'verificando' })

  useEffect(() => {
    prepararCsrf()
      .then(obterSessao)
      .then((usuario) => setEstado(usuario ? { tela: 'captura', usuario } : { tela: 'entrar' }))
      .catch(() => setEstado({ tela: 'entrar' }))
  }, [])

  const abrirCaptura = (usuario: Usuario) => setEstado({ tela: 'captura', usuario })

  // Troca de aba pela barra inferior; o Caderno ainda não existe.
  const navegar = (usuario: Usuario) => (aba: Aba) =>
    setEstado(aba === 'Hoje' ? { tela: 'hoje', usuario } : { tela: 'captura', usuario })

  async function encerrarSessao() {
    try {
      await sair()
    } finally {
      // Depois de sair, o Django troca o token CSRF; pedimos um novo.
      await prepararCsrf().catch(() => undefined)
      setEstado({ tela: 'entrar' })
    }
  }

  return (
    <AppKonsta theme="material" safeAreas>
      {estado.tela === 'verificando' && (
        <Page className="flex items-center justify-center">
          <Preloader />
        </Page>
      )}
      {estado.tela === 'entrar' && (
        <Entrar aoEntrar={abrirCaptura} aoPedirCadastro={() => setEstado({ tela: 'criarConta' })} />
      )}
      {estado.tela === 'criarConta' && (
        <CriarConta aoCriar={abrirCaptura} aoVoltar={() => setEstado({ tela: 'entrar' })} />
      )}
      {estado.tela === 'captura' && (
        <Captura
          usuario={estado.usuario}
          aoSair={encerrarSessao}
          aoRevisar={() => setEstado({ tela: 'revisao', usuario: estado.usuario })}
          aoNavegar={navegar(estado.usuario)}
        />
      )}
      {estado.tela === 'hoje' && <Hoje aoNavegar={navegar(estado.usuario)} />}
      {estado.tela === 'revisao' && <Revisao aoFechar={() => abrirCaptura(estado.usuario)} />}
    </AppKonsta>
  )
}
