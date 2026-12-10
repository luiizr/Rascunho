# UC08 – Focar em uma tarefa

| | |
|---|---|
| **Objetivo no contexto** | Trabalhar em uma tarefa por vez, sem interrupções do próprio app, no ritmo que funcionar melhor para o usuário (referências 12, 13, 14b e 14c do [escopo](../escopo.md#referências)). |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre uma tarefa no modo foco (a partir do UC05). |
| **Pré-condições** | Sessão válida e uma tarefa não concluída. |
| **Condição de sucesso** | A tarefa foi concluída ou o tempo dedicado a ela ficou registrado. |
| **Condição de falha** | O usuário sai sem registrar nada. |

## Cenário principal

1. O app mostra a tarefa escolhida, a próxima ação e o ritmo usado da última vez.
2. O usuário confirma o ritmo e inicia.
3. O app segura as notificações do próprio Rascunho enquanto o modo foco estiver aberto.
4. O app mostra o tempo do bloco atual e quantos blocos já foram feitos.
5. Ao fim de um bloco, o app avisa que é hora da pausa e conta o tempo dela.
6. O usuário repete os passos 4 e 5 até terminar e marca a tarefa como concluída.
7. A API registra a conclusão, o tempo em foco e o número de blocos.

## Extensões

- **2a.** O usuário troca o ritmo:
  - **Pomodoro:** blocos de 25 minutos com pausas de 5, como no estudo da referência 14b.
  - **Flowtime:** sem tempo fixo; quando o usuário decide parar, o app sugere uma pausa proporcional ao tempo trabalhado.
  - **Livre:** só um cronômetro, sem pausas sugeridas.
- **2b.** O usuário ajusta as durações do Pomodoro. O app lembra a escolha para a próxima vez.
- **5a.** O usuário pula a pausa ou a encerra antes da hora.
- **6a.** O usuário sai sem concluir: o tempo em foco fica registrado e a tarefa continua aberta.
- **\*a.** Surge uma ideia no meio do foco: o usuário a captura sem sair da tela (UC02).
- **\*b.** Na segunda fase, o usuário abre as anotações da tarefa sem sair do foco (UC12).

## Prioridade e frequência

Média. Algumas vezes por dia.

## Questões em aberto

- Qual ritmo deixar como padrão. A revisão de 2025 favorece intervalos fixos (referência 14c do [escopo](../escopo.md#referências)), mas o experimento de 2025 não achou diferença e viu o cansaço subir mais rápido no Pomodoro (referência 14b do [escopo](../escopo.md#referências)). Proposta: o app pergunta na primeira vez e depois lembra a escolha.
- Durações do Flowtime: o estudo (referência 14b do [escopo](../escopo.md#referências)) calcula a pausa a partir do tempo estudado, mas eu não confirmei a proporção exata usada nele.

## Na API

Pasta `backend/casos_de_uso/modo_foco/`. Rotas a definir na implementação.
