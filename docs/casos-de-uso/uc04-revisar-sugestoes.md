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

## Extensões

- **2a.** O usuário edita algum campo antes de aceitar: a API grava a versão editada.
- **2b.** O usuário recusa: a ideia volta a ficar não organizada.
- **2c.** O usuário descarta a ideia: ela é apagada.
- **1a.** Em vez de sugestão, há um "preciso de você": o app mostra a pergunta do assistente.
  - **1a1.** O usuário responde, e a ideia volta para o UC03 com a resposta junto.
  - **1a2.** O usuário prefere organizar sozinho e preenche os campos.

## Prioridade e frequência

Alta. Sempre depois do UC03.

## Na API

Pasta `backend/casos_de_uso/revisar_sugestoes/`. Rotas a definir na implementação.
