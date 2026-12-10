# UC10 – Configurar notificações

| | |
|---|---|
| **Objetivo no contexto** | Escolher quais avisos receber e quando, nas configurações do perfil. Todos começam desligados (referências N3 e N4 do [escopo](../escopo.md#referências)). |
| **Nível** | Tarefa principal |
| **Ator principal** | Usuário |
| **Atores secundários** | Navegador (permissão e inscrição de push) |
| **Gatilho** | O usuário abre Perfil > Notificações. |
| **Pré-condições** | Sessão válida. No iPhone, o app adicionado à Tela de Início (referência N1 do [escopo](../escopo.md#referências)). |
| **Condição de sucesso** | As preferências estão salvas e, se algum aviso foi ligado, o aparelho está inscrito para receber push. |
| **Condição de falha** | As preferências continuam como estavam. |

## Cenário principal

1. O app mostra os tipos de aviso: resumo da manhã, lembretes com horário, "o assistente precisa de você", lembrete da revisão semanal, e o horário de silêncio.
2. O usuário liga um tipo de aviso.
3. O app pede permissão de notificação ao navegador, a partir desse toque.
4. O usuário permite.
5. O app inscreve o aparelho no push e envia a inscrição à API.
6. A API guarda a inscrição e as preferências.

## Extensões

- **3a.** A permissão já foi dada antes: o app pula para o passo 5.
- **4a.** O usuário nega a permissão: o app explica como liberar nas configurações do navegador e não salva o aviso como ligado.
- **3b.** iPhone sem o app na Tela de Início: o app explica como adicionar.
- **\*a.** O usuário desliga avisos ou muda horários: a API só atualiza as preferências.

## Prioridade e frequência

Média. Raramente, depois da primeira configuração.

## Na API

Pasta `backend/casos_de_uso/configurar_notificacoes/`. Rotas a definir na implementação.
