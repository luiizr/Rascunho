# UC09 – Consultar o banco de ideias

| | |
|---|---|
| **Objetivo no contexto** | Encontrar ideias guardadas "para algum dia" e trazer alguma para o plano quando fizer sentido. |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Nenhum |
| **Gatilho** | O usuário abre a aba **Caderno**, que reúne o banco de ideias e as anotações de estudo (UC12), ou chega nela pela revisão semanal (UC06). |
| **Pré-condições** | Sessão válida. |
| **Condição de sucesso** | O usuário encontrou o que procurava; se quis, a ideia virou tarefa ou projeto. |
| **Condição de falha** | Nada muda. |

## Cenário principal

1. O app mostra o Caderno com o filtro "Ideias": as ideias guardadas, das mais recentes para as mais antigas.
2. O usuário pesquisa por uma palavra.
3. A API devolve as ideias e as anotações que combinam.
4. O usuário promove uma ideia para tarefa ou projeto, passando pela revisão (UC04).

## Extensões

- **3a.** Nada encontrado: o app avisa e mantém a pesquisa no campo.
- **4a.** O usuário apaga ou arquiva uma ideia que não faz mais sentido.

## Prioridade e frequência

Baixa. Semanal, em geral durante a revisão.

## Questões em aberto

- Pesquisa por semelhança de sentido, além da pesquisa por palavra.

## Na API

Pasta `backend/casos_de_uso/banco_de_ideias/`. Rotas a definir na implementação.
