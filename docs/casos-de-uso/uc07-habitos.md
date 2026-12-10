# UC07 – Acompanhar hábitos

| | |
|---|---|
| **Objetivo no contexto** | Registrar hábitos e tarefas recorrentes e ver o histórico, sem punição por falhar um dia (referência 11 do [escopo](../escopo.md#referências)). |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário marca um hábito na tela "Hoje" ou abre a tela de hábitos. |
| **Pré-condições** | Sessão válida e pelo menos um hábito criado (pelo UC04 ou manualmente). |
| **Condição de sucesso** | O registro do dia está guardado e o histórico atualizado. |
| **Condição de falha** | Nada muda. |

## Cenário principal

1. O app mostra os hábitos previstos para hoje.
2. O usuário marca um hábito como feito.
3. A API registra o dia.
4. O app mostra o histórico das últimas semanas, sem contador de sequência que volta a zero.

## Extensões

- **2a.** O usuário desmarca um registro feito por engano.
- **\*a.** O usuário cria, edita a frequência (diária, dias da semana, semanal) ou arquiva um hábito.

## Prioridade e frequência

Média. Todo dia.

## Na API

Pasta `backend/casos_de_uso/habitos/`. Rotas a definir na implementação.
