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
- **3c.** Ideia que não diz o que fazer de concreto ("terminar o sistema" sem dizer o que falta): o assistente é instruído a responder "preciso de você" em vez de inventar etapas genéricas.
- **4a.** Resposta fora do formato: a API descarta a resposta daquela ideia e a marca como "preciso de você", sem inventar nada no lugar.

## Prioridade e frequência

Alta. Algumas vezes por dia, sob demanda.

## Questões em aberto

- **Decidido:** até 10 ideias por pedido, as mais antigas primeiro. O plano gratuito do Groq limita os tokens por minuto (referência 17 do [escopo](../escopo.md#referências)), e cada ideia pode ter até 1.000 caracteres. O número é uma escolha prudente, ainda sem medição real de consumo.
- **Decidido:** a busca por ideias parecidas (pgvector) fica fora da primeira versão; o passo 2 envia só as ideias pendentes.
- O nome exato do modelo Flash-Lite do Gemini não aparece nas páginas de documentação consultadas; ele fica na variável `GEMINI_MODELO` e precisa ser conferido no AI Studio.

## Na API

Pasta `backend/casos_de_uso/organizar_ideias/`. A conversa com o Groq e o Gemini fica em `backend/nucleo/assistente.py`, cada um pelo SDK oficial e com o formato de resposta fixo (JSON Schema). No Groq, o modo estrito exige todos os campos em `required` e `additionalProperties: false` (referência R7 do escopo).

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/organizacoes/` | Manda até 10 ideias pendentes para o assistente e guarda uma sugestão ou pergunta para cada uma. Responde 503 se nenhum serviço responder |

Limite de 20 pedidos por hora por usuário, para poupar a cota gratuita.
