# UC02 – Capturar uma ideia

| | |
|---|---|
| **Objetivo no contexto** | Tirar uma ideia da cabeça em poucos segundos, sem decidir nada sobre ela agora (referências 1 e 3 do [escopo](../escopo.md#referências)). |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre o app ou volta para a tela de captura. |
| **Pré-condições** | Sessão válida (UC01). |
| **Condição de sucesso** | A ideia está guardada como "não organizada" e a caixa de texto está vazia, pronta para a próxima. |
| **Condição de falha** | A ideia não foi guardada, mas o texto continua na caixa para o usuário tentar de novo. |

## Cenário principal

1. O app mostra a caixa de texto com o cursor já posicionado.
2. O usuário digita a ideia e aperta Enter (ou o botão de enviar).
3. O app envia o texto para a API.
4. A API guarda a ideia como "não organizada", com data e hora.
5. O app limpa a caixa e mostra a ideia no topo da lista de ideias recentes.
6. O usuário repete os passos 2 a 5 quantas vezes quiser.

## Extensões

- **2a.** Texto vazio ou só com espaços: o app não envia nada.
- **3a.** Sem internet ou API fora do ar: o texto continua na caixa e o app avisa que não conseguiu guardar.
- **3b.** Banco ainda acordando: o envio demora mais; o app mostra que está guardando e não limpa a caixa antes da resposta.
- **5a.** O usuário apaga uma ideia recente que digitou errado.

## Variações

- **2.** O usuário pode usar o ditado do teclado do celular; para o app, continua sendo texto.

## Prioridade e frequência

Alta. É o caso mais frequente: várias vezes por dia.

## Questões em aberto

- Guardar ideias no próprio aparelho quando estiver sem internet e enviar depois.

## Na API

Pasta `backend/casos_de_uso/capturar_ideia/`. O modelo `Ideia` fica em `backend/dominio/`, porque outros casos de uso (UC03, UC04, UC09) também trabalham com ele.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/ideias/` | Lista as 50 ideias mais recentes ainda não organizadas do usuário |
| POST | `/api/ideias/` | Guarda uma ideia nova |
| DELETE | `/api/ideias/<id>/` | Apaga uma ideia do próprio usuário |

Todas exigem sessão aberta (UC01). Uma ideia de outra pessoa responde como se não existisse (404).
