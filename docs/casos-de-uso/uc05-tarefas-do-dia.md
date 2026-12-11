# UC05 – Cumprir as tarefas do dia

| | |
|---|---|
| **Objetivo no contexto** | Saber o que fazer hoje, e por quê, e ver o progresso conforme as tarefas são concluídas. |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre a aba "Hoje". |
| **Pré-condições** | Sessão válida. |
| **Condição de sucesso** | As tarefas concluídas estão marcadas, com data, e o progresso do dia está atualizado. |
| **Condição de falha** | Nada muda. |

## Cenário principal

1. O app mostra poucas tarefas para hoje, ordenadas por importância e prazo, cada uma com o motivo de importar, e os hábitos do dia.
2. O usuário conclui uma tarefa.
3. A API marca a tarefa como concluída.
4. O app atualiza o progresso do dia.

## Extensões

- **1a.** Nenhuma tarefa para hoje: o app sugere ver as tarefas da semana ou ir para a captura.
- **1b.** O usuário troca o filtro (Esta semana, Próxima semana, Sem data ou Hábitos) e vê as tarefas daquele período. As concluídas hoje aparecem separadas, embaixo.
- **2a.** O usuário muda a tarefa de período: adia ou traz para hoje.
- **2b.** O usuário abre a tarefa no modo foco (UC08).
- **2c.** O usuário desfaz uma conclusão marcada por engano.

## Prioridade e frequência

Alta. Todo dia.

## Questões em aberto

- Número máximo de tarefas por dia. É uma escolha de design, sem estudo que indique o número certo. Por enquanto não há limite.
- O período é guardado como rótulo ("hoje", "esta semana"), não como data. Uma tarefa de hoje que não foi feita continua em Hoje no dia seguinte, como pendência. A revisão semanal (UC06) deve resolver o que ficou para trás; trocar o rótulo por uma data é uma decisão que fica para ela.
- Hábitos aparecem só para consulta; marcar o hábito do dia é o UC07.

## Na API

Pasta `backend/casos_de_uso/tarefas_do_dia/`.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/tarefas/` | Tarefas pendentes de todos os períodos e as concluídas hoje, por importância e depois urgência |
| PATCH | `/api/tarefas/<id>/` | Muda só o período da tarefa (2a) |
| POST | `/api/tarefas/<id>/concluir/` | Marca como concluída agora (passo 3); concluir de novo mantém o horário original |
| POST | `/api/tarefas/<id>/desfazer/` | Desfaz a conclusão (2c) |
| GET | `/api/habitos/` | Hábitos ativos, só para consulta |
