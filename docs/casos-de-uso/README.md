# Casos de uso

Aqui está cada coisa que dá para fazer no Rascunho, descrita do ponto de vista de quem usa. Os requisitos de onde eles saem estão no [escopo](../escopo.md#6-requisitos).

## Formato

Cada caso segue o modelo de Alistair Cockburn [C1], adaptado para o português e com alguns campos opcionais deixados de lado:

| Campo | O que diz |
|---|---|
| **Nome** | O objetivo, em forma de verbo |
| **Objetivo no contexto** | O objetivo explicado em uma ou duas frases |
| **Nível** | *Resumo*, *Tarefa principal* ou *Subfunção* |
| **Ator principal** | Quem quer alcançar o objetivo |
| **Atores secundários** | Outros sistemas envolvidos |
| **Gatilho** | O que dá início ao caso |
| **Pré-condições** | O que já precisa ser verdade antes |
| **Condição de sucesso** | Como fica tudo quando o objetivo é alcançado |
| **Condição de falha** | Como fica tudo quando o objetivo é abandonado |
| **Cenário principal** | Os passos do caminho feliz, do gatilho ao objetivo |
| **Extensões** | Desvios, cada um ligado a um passo do cenário (ex.: *3a*) |
| **Prioridade e frequência** | Quanto o caso importa e com que frequência acontece |
| **Questões em aberto** | O que ainda precisa ser decidido |
| **Na API** | Pasta do código e rotas |

O escopo de todos os casos é o mesmo: o Rascunho inteiro (app e API) visto de fora, como uma caixa-preta.

## Atores

| Ator | Quem é |
|---|---|
| **Usuário** | Quem tem uma conta no app. Cada usuário vê só os próprios dados. |
| **Visitante** | Quem ainda não tem conta ou não entrou. |
| **Assistente** | O modelo de linguagem (Groq, com Gemini como reserva). Só sugere. |
| **Agendador** | O cron da Vercel e o cron-job.org, que chamam a API em horários marcados. |
| **Serviço de push** | O serviço do navegador que entrega as notificações (Web Push). |

## Lista

| Código | Caso de uso | Nível | Prioridade | Pasta na API | Situação |
|---|---|---|---|---|---|
| [UC01](uc01-entrar.md) | Entrar no app | Subfunção | Alta | `casos_de_uso/entrar/` | Implementado |
| [UC13](uc13-criar-conta.md) | Criar uma conta | Subfunção | Alta | `casos_de_uso/criar_conta/` | Implementado |
| [UC02](uc02-capturar-ideia.md) | Capturar uma ideia | Tarefa principal | Alta | `casos_de_uso/capturar_ideia/` | Implementado |
| [UC03](uc03-organizar-ideias.md) | Organizar ideias com o assistente | Tarefa principal | Alta | `casos_de_uso/organizar_ideias/` | Implementado |
| [UC04](uc04-revisar-sugestoes.md) | Revisar as sugestões | Tarefa principal | Alta | `casos_de_uso/revisar_sugestoes/` | Implementado |
| [UC05](uc05-tarefas-do-dia.md) | Cumprir as tarefas do dia | Tarefa principal | Alta | `casos_de_uso/tarefas_do_dia/` | Implementado (sem modo foco) |
| [UC06](uc06-revisao-semanal.md) | Planejar e revisar a semana | Tarefa principal | Média | `casos_de_uso/revisao_semanal/` | Planejado |
| [UC07](uc07-habitos.md) | Acompanhar hábitos | Tarefa principal | Média | `casos_de_uso/habitos/` | Planejado |
| [UC08](uc08-modo-foco.md) | Focar em uma tarefa | Tarefa principal | Média | `casos_de_uso/modo_foco/` | Planejado |
| [UC09](uc09-banco-de-ideias.md) | Consultar o banco de ideias | Tarefa principal | Baixa | `casos_de_uso/banco_de_ideias/` | Planejado |
| [UC10](uc10-configurar-notificacoes.md) | Configurar notificações | Tarefa principal | Média | `casos_de_uso/configurar_notificacoes/` | Planejado |
| [UC11](uc11-enviar-notificacoes.md) | Enviar notificações | Tarefa principal | Média | `casos_de_uso/enviar_notificacoes/` | Planejado |
| [UC12](uc12-anotacoes-de-estudo.md) | Fazer anotações de estudo | Tarefa principal | Média | `casos_de_uso/anotacoes_de_estudo/` | Segunda fase |

As pastas marcadas como "Planejado" são criadas quando o caso começa a ser implementado.

## Referências

- C1. COCKBURN, Alistair. *Basic Use Case Template*. Humans and Technology, TR.96.03a, versão 2, 1998. https://www.cs.helsinki.fi/u/mluukkai/ohmas09/usecase.pdf
- C2. COCKBURN, Alistair. *Writing Effective Use Cases*. Addison-Wesley, 2001.
