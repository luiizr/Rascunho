# UC05 – Cumprir as tarefas do dia

| | |
|---|---|
| **Objetivo no contexto** | Saber o que fazer hoje, e por quê, e ver o progresso conforme as tarefas são concluídas. |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre a tela "Hoje". |
| **Pré-condições** | Sessão válida. |
| **Condição de sucesso** | As tarefas concluídas estão marcadas, com data, e o progresso do dia está atualizado. |
| **Condição de falha** | Nada muda. |

## Cenário principal

1. O app mostra poucas tarefas para hoje, ordenadas por importância e prazo, cada uma com o motivo de importar, e os hábitos do dia.
2. O usuário conclui uma tarefa.
3. A API marca a tarefa como concluída.
4. O app atualiza o progresso do dia.

## Extensões

- **1a.** Nenhuma tarefa para hoje: o app sugere escolher tarefas da semana ou do banco de ideias.
- **2a.** O usuário adia a tarefa para outro dia.
- **2b.** O usuário abre a tarefa no modo foco (UC08).
- **2c.** O usuário desfaz uma conclusão marcada por engano.

## Prioridade e frequência

Alta. Todo dia.

## Questões em aberto

- Número máximo de tarefas por dia. É uma escolha de design, sem estudo que indique o número certo.

## Na API

Pasta `backend/casos_de_uso/tarefas_do_dia/`. Rotas a definir na implementação.
