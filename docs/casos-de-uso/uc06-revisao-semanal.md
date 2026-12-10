# UC06 – Planejar e revisar a semana

| | |
|---|---|
| **Objetivo no contexto** | Olhar a semana que passou e escolher o que entra na próxima, como na revisão semanal do GTD (referência 1 do [escopo](../escopo.md#referências)). |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre a revisão semanal, por conta própria ou pelo lembrete (UC11). |
| **Pré-condições** | Sessão válida. |
| **Condição de sucesso** | A semana seguinte tem tarefas escolhidas, e as pendências antigas foram resolvidas (mantidas, adiadas ou descartadas). |
| **Condição de falha** | A revisão fica incompleta; o que já foi decidido continua salvo. |

## Cenário principal

1. O app mostra o que foi concluído na semana.
2. O app mostra o que ficou pendente; para cada item, o usuário mantém, adia ou descarta.
3. O app mostra ideias não organizadas e convida a organizá-las (UC03).
4. O app mostra os projetos ativos e o banco de ideias, e o usuário escolhe o que entra na próxima semana.
5. A API guarda o plano da semana.

## Extensões

- **3a.** Nenhuma ideia pendente: o passo é pulado.
- **\*a.** O usuário para no meio: o que já foi decidido fica salvo, e a revisão pode ser retomada.

## Prioridade e frequência

Média. Uma vez por semana.

## Questões em aberto

- Não há estudo comparando a frequência ideal de revisão; semanal segue o GTD.

## Na API

Pasta `backend/casos_de_uso/revisao_semanal/`. Rotas a definir na implementação.
