# UC12 – Fazer anotações de estudo

> Segunda fase do projeto.

| | |
|---|---|
| **Objetivo no contexto** | Guardar o que foi aprendido junto da tarefa, do projeto ou da ideia que motivou o estudo, para que o Rascunho seja também um caderno de anotações. |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre "Anotações" num item ou cria uma anotação na aba **Caderno**, que reúne anotações e o banco de ideias (UC09). |
| **Pré-condições** | Sessão válida. |
| **Condição de sucesso** | A anotação está guardada, ligada ao item escolhido (ou solta), e pode ser encontrada pela busca. |
| **Condição de falha** | O texto continua no editor, sem ser perdido, para o usuário tentar de novo. |

## Cenário principal

1. O usuário abre uma tarefa, projeto ou ideia e toca em "Anotações".
2. O app mostra as anotações já ligadas ao item, das mais recentes para as mais antigas.
3. O usuário cria uma anotação e escreve.
4. O app guarda o texto automaticamente enquanto o usuário escreve.
5. A API registra a anotação ligada ao item.

## Extensões

- **1a.** O usuário cria a anotação direto no Caderno, sem item: ela fica solta e pode ser ligada a um item depois.
- **3a.** O usuário escreve durante o modo foco (UC08), sem sair da tela.
- **3b.** O usuário marca um trecho como pergunta para revisar depois (veja as questões em aberto).
- **4a.** Sem internet: o texto fica no aparelho e é enviado quando a conexão voltar.
- **\*a.** O usuário pesquisa por palavra em todas as anotações.

## Prioridade e frequência

Média, na segunda fase. Sempre que o usuário estiver estudando algo.

## Questões em aberto

- **Revisão com perguntas.** Se testar e espaçar as revisões no tempo são as técnicas de estudo com melhor evidência, e resumir e reler têm pouca (referência 16b do [escopo](../escopo.md#referências)). Proposta: a anotação pode ter perguntas, e o app as mostra de novo em intervalos crescentes. Isso seria um caso de uso próprio, ainda a confirmar.
- Formatação do texto: texto simples ou Markdown.
- Se o assistente pode sugerir perguntas a partir de uma anotação. Ele continuaria só sugerindo, sem salvar nada sozinho.

## Na API

Pasta `backend/casos_de_uso/anotacoes_de_estudo/`. Rotas a definir na implementação.
