# UC03 – Organizar ideias com o assistente

| | |
|---|---|
| **Objetivo no contexto** | Receber uma proposta de organização para as ideias pendentes, sem que nada mude antes da confirmação do usuário. |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Assistente (Groq; Gemini como reserva) |
| **Gatilho** | O usuário toca em "Organizar" com ideias não organizadas na lista. |
| **Pré-condições** | Sessão válida e pelo menos uma ideia não organizada. |
| **Condição de sucesso** | Cada ideia enviada tem uma sugestão ou uma pergunta guardada, à espera de revisão (UC04). As listas de tarefas não mudaram. |
| **Condição de falha** | As ideias continuam não organizadas, como estavam. |

## Cenário principal

1. O app pede à API para organizar as ideias pendentes.
2. A API monta o pedido para o assistente: princípios de produtividade fixos e curtos, as ideias pendentes e, quando ajuda, ideias e tarefas parecidas do próprio usuário.
3. O assistente responde no formato fixo combinado.
4. A API confere a resposta: campos obrigatórios, valores dentro das opções permitidas.
5. A API guarda, para cada ideia, uma **sugestão** (tipo, próxima ação, subtarefas, importância, urgência, período e duração estimada) ou um **"preciso de você"** com uma pergunta.
6. O app leva o usuário para a revisão (UC04).

## Extensões

- **3a.** Groq fora do ar ou sem cota: a API tenta o Gemini.
- **3b.** Os dois falham: a API avisa que o assistente está indisponível; as ideias ficam como estavam e o resto do app continua funcionando.
- **4a.** Resposta fora do formato: a API descarta a resposta daquela ideia e a marca como "preciso de você", sem inventar nada no lugar.

## Prioridade e frequência

Alta. Algumas vezes por dia, sob demanda.

## Questões em aberto

- Quantas ideias mandar por pedido, para caber nas cotas gratuitas.
- Se a busca por ideias parecidas (pgvector) entra na primeira versão.

## Na API

Pasta `backend/casos_de_uso/organizar_ideias/`. Rotas a definir na implementação.
