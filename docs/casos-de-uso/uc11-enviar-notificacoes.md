# UC11 – Enviar notificações

| | |
|---|---|
| **Objetivo no contexto** | Entregar no horário certo os avisos que o usuário ligou, e nenhum além deles. |
| **Nível** | Tarefa principal |
| **Ator principal** | Agendador (cron da Vercel uma vez por dia; cron-job.org para horários marcados (referências N6 e N7 do [escopo](../escopo.md#referências))) |
| **Atores secundários** | Serviço de push do navegador |
| **Gatilho** | O agendador chama a rota de envio da API. |
| **Pré-condições** | Preferências salvas (UC10) e chamada autenticada com o token do agendador. |
| **Condição de sucesso** | Os avisos devidos foram entregues ao serviço de push e marcados como enviados. |
| **Condição de falha** | Os avisos ficam pendentes para a próxima chamada. |

## Cenário principal

1. O agendador chama a API com o token secreto.
2. A API verifica o token.
3. A API levanta os avisos devidos agora: resumo da manhã, lembretes, perguntas do assistente, revisão semanal.
4. A API descarta os que caem no horário de silêncio.
5. A API envia cada aviso ao serviço de push.
6. A API marca os avisos como enviados.

## Extensões

- **2a.** Token ausente ou errado: a API recusa e não envia nada.
- **4a.** O modo foco está aberto (UC08): os avisos ficam para depois.
- **5a.** O serviço de push diz que a inscrição expirou: a API apaga a inscrição; o usuário precisará ligar os avisos de novo no aparelho.

## Prioridade e frequência

Média. Várias vezes por dia, automaticamente.

## Na API

Pasta `backend/casos_de_uso/enviar_notificacoes/`. Rotas a definir na implementação.
