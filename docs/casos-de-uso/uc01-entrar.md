# UC01 – Entrar no app

| | |
|---|---|
| **Objetivo no contexto** | O usuário entra uma vez e, nas próximas aberturas, o app já começa logado, direto na captura. |
| **Nível** | Subfunção |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre o app sem uma sessão válida. |
| **Pré-condições** | A conta já existe (UC13). |
| **Condição de sucesso** | Existe uma sessão válida por 30 dias, renovada a cada acesso, e o app mostra a captura (UC02). |
| **Condição de falha** | Nenhuma sessão é criada e o app continua na tela de entrada. |

## Cenário principal

1. O app pede à API o cookie CSRF.
2. O app pergunta à API se já existe uma sessão.
3. A API responde que não há sessão, e o app mostra a tela de entrada.
4. O usuário informa e-mail e senha e envia.
5. A API confere os dados, cria a sessão e devolve o usuário.
6. O app abre a captura.

## Extensões

- **3a.** Já existe sessão válida: o app pula a tela de entrada e abre direto a captura.
- **4a.** O usuário ainda não tem conta: toca em "Criar conta" e segue para o UC13.
- **5a.** E-mail ou senha errados: a API recusa sem dizer qual dos dois está errado, e o app mostra a mensagem e mantém o e-mail digitado.
- **5b.** Pedido sem o token CSRF: a API recusa o pedido.
- **5c.** Mais de 10 tentativas em um minuto: a API pede para esperar antes de tentar de novo.
- **\*a.** A qualquer momento, o usuário pode sair: a API encerra a sessão e o app volta para a tela de entrada.

## Prioridade e frequência

Alta. Acontece raramente, já que a sessão dura 30 dias e se renova a cada uso.

## Questões em aberto

- O limite de tentativas usa o cache em memória do Django. Na Vercel, cada instância da função tem o seu próprio contador; um limite global exigiria um cache compartilhado.

## Na API

Pasta `backend/casos_de_uso/entrar/`.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/sessao/csrf/` | Grava o cookie CSRF |
| GET | `/api/sessao/` | Diz se há sessão e quem está logado |
| POST | `/api/sessao/` | Entra, com e-mail e senha |
| DELETE | `/api/sessao/` | Sai |
