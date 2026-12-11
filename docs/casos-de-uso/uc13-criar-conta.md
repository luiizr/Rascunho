# UC13 – Criar uma conta

| | |
|---|---|
| **Objetivo no contexto** | Qualquer pessoa cria a própria conta pelo app e já começa a usar, sem depender do painel administrativo. |
| **Nível** | Subfunção |
| **Ator principal** | Visitante |
| **Atores secundários** | Nenhum |
| **Gatilho** | Na tela de entrar, o visitante toca em "Criar conta". |
| **Pré-condições** | Nenhuma sessão ativa. |
| **Condição de sucesso** | A conta existe, a sessão já está aberta (como no UC01) e o app mostra a captura (UC02). |
| **Condição de falha** | Nenhuma conta é criada, e os dados digitados continuam no formulário, menos a senha. |

## Cenário principal

1. O app mostra o formulário: nome, e-mail, senha e confirmação da senha.
2. O visitante preenche e envia. O app confere se a senha e a confirmação são iguais.
3. A API confere os dados: e-mail válido e ainda não usado, e uma senha que passe nas regras de segurança do Django.
4. A API cria a conta e abre a sessão.
5. O app abre a captura.

## Extensões

- **2a.** Senha e confirmação diferentes: o app não envia nada, avisa embaixo da confirmação e limpa esse campo. A confirmação existe para evitar uma conta com senha digitada errado, já que ainda não há recuperação de senha.
- **3a.** E-mail já cadastrado: a API recusa, e o app sugere entrar (UC01).
- **3b.** Senha fraca (curta, comum, só números ou parecida com o nome ou o e-mail): a API recusa e devolve o motivo, que o app mostra embaixo do campo.
- **3c.** Mais de 5 cadastros em uma hora vindos do mesmo endereço: a API pede para esperar.
- **3d.** Pedido sem o token CSRF: a API recusa o pedido.

## Prioridade e frequência

Alta. Uma vez por pessoa.

## Questões em aberto

- Avisar que um e-mail já está cadastrado permite descobrir quem tem conta. É o comportamento comum em cadastros, mas pode ser trocado por uma confirmação por e-mail quando o app tiver envio de e-mails.
- Confirmação do e-mail e recuperação de senha: dependem de um serviço de envio de e-mails, ainda não escolhido.
- O limite de cadastros tem a mesma limitação do UC01: na Vercel, ele vale por instância da função.

## Na API

Pasta `backend/casos_de_uso/criar_conta/`.

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/contas/` | Cria a conta com nome, e-mail e senha e já abre a sessão |
