# UC04 – Revisar as sugestões

| | |
|---|---|
| **Objetivo no contexto** | Decidir, sugestão por sugestão, o que vira tarefa, projeto, hábito ou ideia para algum dia. É aqui que a palavra final fica com o usuário. |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Assistente (só na extensão 3c) |
| **Gatilho** | O usuário abre a revisão, vindo do UC03 ou de uma notificação "o assistente precisa de você". |
| **Pré-condições** | Sessão válida e pelo menos uma sugestão ou pergunta pendente. |
| **Condição de sucesso** | Cada sugestão revisada virou item nas listas (aceita ou editada) ou foi descartada. |
| **Condição de falha** | As sugestões não revisadas continuam pendentes, sem mudar nada nas listas. |

## Cenário principal

1. O app mostra a primeira sugestão: a ideia original e o que o assistente propõe.
2. O usuário aceita.
3. A API cria o item correspondente (tarefa, projeto com subtarefas, hábito ou ideia para algum dia) e marca a ideia como organizada.
4. O app mostra a próxima sugestão, até acabar.
5. O app mostra um resumo do que aconteceu com cada sugestão: quantas foram aceitas, respondidas, recusadas e descartadas, e para onde cada uma foi.

## Extensões

- **2a.** O usuário edita algum campo antes de aceitar: a API grava a versão editada.
- **2b.** O usuário recusa: a ideia volta a ficar não organizada.
- **2c.** O usuário descarta a ideia: ela é apagada.
- **1a.** Em vez de sugestão, há um "preciso de você": o app mostra a pergunta do assistente.
  - **1a1.** O usuário responde, e a ideia volta para a captura com a resposta junto, marcada como "Respondida". No resumo do passo 5, o app oferece organizar de novo na hora (UC03), para o assistente usar a resposta.
  - **1a2.** O usuário prefere organizar sozinho e preenche os campos.

## Prioridade e frequência

Alta. Sempre depois do UC03.

## Na API

Pasta `backend/casos_de_uso/revisar_sugestoes/`.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/sugestoes/` | Lista as sugestões e perguntas pendentes, com o texto da ideia |
| POST | `/api/sugestoes/<id>/aceitar/` | Aceita, com ou sem edições, e cria o item (2, 2a, 1a2) |
| POST | `/api/sugestoes/<id>/recusar/` | Devolve a ideia para a captura (2b) |
| POST | `/api/sugestoes/<id>/responder/` | Guarda a resposta e devolve a ideia para o assistente (1a1) |
| DELETE | `/api/ideias/<id>/` | Descarta a ideia, a mesma rota do UC02 (2c) |

O que cada tipo vira ao ser aceito:

- **Tarefa:** uma tarefa com a próxima ação como título.
- **Projeto:** um projeto com o texto da ideia como título; a próxima ação vira a primeira tarefa, com o período sugerido, e as etapas viram tarefas sem data.
- **Hábito:** um hábito com a próxima ação como título. A frequência é definida no UC07.
- **Algum dia:** a própria ideia vai para o banco de ideias (UC09).
