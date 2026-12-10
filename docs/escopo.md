# Escopo do Rascunho

| | |
|---|---|
| **Projeto** | Rascunho |
| **Documento** | Declaração de escopo |
| **Versão** | 0.4 |
| **Data** | Dezembro de 2026 |
| **Situação** | Em definição |

Este documento reúne a idéia principal do projeto, as decisões tomadas e a pesquisa que foi feita por trás para chegar a essas conclusões. Sempre que uma escolha se apoia em estudo, livro ou documentação, a referência aparece entre colchetes, e a lista completa está no final. Quando algo é algo mais direto como uma decisão de design ou correlatos, aparece descrito.

A organização das seções segue o que costuma compor uma declaração de escopo: descrição do produto, entregas, critérios de aceitação, o que fica de fora, restrições e premissas [E1][E2][E3]. Os casos de uso estão detalhados à parte, em [casos-de-uso](casos-de-uso/README.md).

Pesquisa feita em dezembro de 2026.

---

## 1. Problema

A gente tem ideias o tempo todo: no ônibus, no meio de uma reunião, antes de dormir. Sem um lugar confiável para jogá-las, elas ou se perdem ou ficam rodando na cabeça. E quando finalmente são anotadas, viram uma lista enorme e sem ordem, que ninguém tem vontade de abrir.

## 2. Objetivos

**Objetivo geral:** oferecer um lugar rápido para tirar ideias da cabeça e ajuda para transformá-las em um plano simples, sem tirar de você a decisão final.

**Objetivos específicos:**

1. Registrar uma ideia em poucos segundos, a partir do celular, sem escolher categoria ou data na hora.
2. Sugerir uma organização para cada ideia (tipo, próxima ação, importância, urgência e período), que só vale depois da sua confirmação.
3. Mostrar o que fazer hoje e nesta semana, com poucas tarefas e o motivo de cada uma.
4. Funcionar inteiro em planos gratuitos de hospedagem, banco e modelo de linguagem.

## 3. Justificativa

### Tirar da cabeça alivia a cabeça

A separação entre *capturar* e *organizar* vem do método GTD, de David Allen [1]. Heylighen e Vidal analisaram o método pela ótica da ciência cognitiva e concluíram que a psicologia dá suporte às recomendações dele [2]. Guardar informação fora da mente, no papel ou num app, é o que a pesquisa chama de *cognitive offloading*, e reduz o esforço mental da tarefa [3].

Masicampo e Baumeister mostraram algo ainda mais direto: quando uma pessoa faz um plano concreto para um objetivo pendente, aquele objetivo para de atrapalhar a concentração em outras coisas [4].

Um detalhe honesto: o famoso "efeito Zeigarnik" (a ideia de que lembramos mais das tarefas inacabadas) não se confirmou numa meta-análise de 2025 [4b]. Por isso o projeto se apoia no estudo de Masicampo e Baumeister, que fala de interferência, e não nessa ideia popular.

### Plano concreto ganha de intenção vaga

- Planos no formato "quando acontecer X, eu faço Y" aumentam bastante a chance de cumprir um objetivo. Uma meta-análise com 94 estudos e mais de 8 mil participantes encontrou um efeito de tamanho médio a grande (d = 0,65) [5]. Por isso o assistente sugere uma próxima ação concreta, com quando e onde.
- Metas específicas levam a desempenho melhor do que "vou fazer o meu melhor" [6]. Cada tarefa no app começa com um verbo e tem um resultado que dá para conferir.

### Tarefas grandes enganam

A gente subestima o tempo que as coisas levam; é a chamada falácia do planejamento [7]. Quebrar a tarefa em partes reduziu esse erro em um estudo [8], mas outros estudos tiveram resultados mistos. Por isso o assistente divide ideias grandes em etapas, sem prometer que isso resolve tudo.

### O urgente engole o importante

As pessoas tendem a escolher tarefas urgentes mesmo quando outras são claramente melhores. Lembrar o benefício de cada tarefa na hora da escolha diminuiu esse efeito [9]. No app, importância e urgência são campos separados, e a tela do dia mostra por que cada tarefa importa.

A Matriz de Eisenhower aparece só como forma de visualizar esses dois eixos. Não encontrei estudo que a valide como método.

### Ver o progresso motiva

Num estudo com diários de 238 profissionais, avançar num trabalho significativo foi o evento que mais melhorou o dia das pessoas [10]. Tarefas concluídas ficam visíveis no dia e na semana.

### Hábito leva tempo, e falhar um dia não zera nada

O tempo médio para um comportamento virar automático foi de 66 dias, com muita variação entre pessoas, e perder um dia não atrapalhou de forma significativa [11]. Por isso o app mostra o histórico dos hábitos, mas não "zera a sequência" quando você falha.

### Foco é frágil

Interrupções aumentam estresse, frustração e sensação de pressa [12]. E trocar de tarefa deixa um "resíduo de atenção" na tarefa anterior [13]. Daí o modo foco: uma tarefa na tela, sem avisos do app.

O modo foco oferece três ritmos, e a escolha fica com você, porque a evidência ainda não aponta um vencedor:

- **Pomodoro:** 25 minutos de trabalho e 5 de pausa.
- **Flowtime:** você decide quando parar, e a pausa é proporcional ao tempo trabalhado.
- **Livre:** sem timer de pausa.

O que dizem os estudos:

- Uma revisão de escopo de 2025 reuniu 32 estudos. Nos três ensaios randomizados incluídos (87 participantes no total), intervalos fixos no estilo Pomodoro reduziram o cansaço em cerca de 20% em relação a pausas livres [14c]. A amostra desses ensaios é pequena, e boa parte dos estudos da revisão mede apenas a percepção dos participantes.
- Já um experimento de 2025 com 94 universitários comparou Pomodoro, Flowtime e pausas livres numa sessão de estudo de 2 horas. Ele não encontrou diferença em produtividade, tarefas concluídas ou estado de fluxo; no Pomodoro, o cansaço subiu mais rápido ao longo da sessão [14b].
- O estudo de 2023 com estudantes também comparou pausas no estilo Pomodoro com pausas livres [14].

### Anotar para aprender

Numa revisão de dez técnicas de estudo, as duas com maior utilidade foram **se testar** (tentar lembrar sem olhar) e **espaçar as revisões no tempo**. Resumir, grifar e reler tiveram utilidade baixa [16b]. Por isso a área de estudos não é só um lugar para guardar texto: a ideia é que uma anotação possa virar uma pergunta para você responder mais tarde. Essa parte fica para uma segunda fase.

### Notificações com moderação

Receber notificações aumentou sintomas de desatenção [N3]. Num experimento de 24 horas sem notificações, as pessoas se sentiram menos distraídas e mais produtivas, mas algumas ficaram ansiosas por perder avisos [N4]. Diante disso, a decisão (minha, de design) foi: poucas notificações, todas opcionais.

### O que esperar

Uma revisão de 32 estudos encontrou relação entre gestão do tempo e mais sensação de controle, satisfação e saúde, com menos estresse. Já a relação com desempenho não ficou clara [15]. Uma meta-análise mais recente achou efeito moderado no desempenho e maior no bem-estar [16]. Então o objetivo do Rascunho é deixar a cabeça mais leve, e não só aumentar o número de tarefas riscadas.

A revisão semanal vem do GTD [1]. Não achei estudo comparando a frequência ideal de revisão.

## 4. Descrição do produto

O Rascunho é um app web, pensado primeiro para o celular, que funciona em duas etapas:

1. **Capturar sem atrito.** Você abre o app, já está logado, e a primeira coisa na tela é uma caixa para digitar. Escreve, envia, pronto.
2. **Organizar depois, com ajuda.** Mais tarde, um assistente lê o que você jogou lá e sugere como organizar: se aquilo é uma tarefa, um projeto com várias etapas, um hábito ou só uma ideia para algum dia; o que fazer primeiro; e em que período.

Duas regras valem para o assistente:

- **Ele só sugere.** Nada vira tarefa sem você aceitar.
- **Ele pode dizer que não sabe.** Quando estiver em dúvida, em vez de chutar, ele te faz uma pergunta.

E o app continua funcionando mesmo quando o assistente estiver fora do ar ou sem cota: a captura e as listas não dependem dele.

Numa segunda fase, o Rascunho ganha uma **área de estudos**: qualquer tarefa, projeto ou ideia pode receber anotações. Assim, ele deixa de ser só uma lista de tarefas e passa a ser também um caderno, onde o que você aprende fica junto daquilo que motivou o estudo. As anotações ficam na mesma aba das ideias "para algum dia", chamada **Caderno**: os dois são coisas guardadas para consultar depois, e não para fazer hoje.

## 5. Partes interessadas

| Papel | Quem |
|---|---|
| Dono do produto e desenvolvedor | Autor do repositório |
| Usuário | Qualquer pessoa que crie uma conta no próprio app. Cada um vê só os próprios dados |
| Serviços externos | Vercel, Neon, Groq, Google (Gemini), cron-job.org |

## 6. Requisitos

### 6.1 Funcionais

Cada requisito vira um caso de uso, descrito em [casos-de-uso](casos-de-uso/README.md).

| Código | Requisito | Caso de uso |
|---|---|---|
| RF01 | Entrar com e-mail e senha e continuar logado por 30 dias, renovados a cada acesso | UC01 |
| RF13 | Criar uma conta pelo próprio app, com nome, e-mail e senha | UC13 |
| RF02 | Registrar uma ideia digitando um texto e enviando | UC02 |
| RF03 | Pedir ao assistente uma sugestão de organização para as ideias pendentes | UC03 |
| RF04 | Aceitar, editar ou recusar cada sugestão e responder às perguntas do assistente | UC04 |
| RF05 | Ver as tarefas de hoje, com o motivo de cada uma, e marcá-las como concluídas | UC05 |
| RF06 | Planejar a semana e fazer uma revisão semanal guiada | UC06 |
| RF07 | Registrar hábitos e tarefas recorrentes, com histórico | UC07 |
| RF08 | Trabalhar em uma tarefa por vez no modo foco, escolhendo o ritmo: Pomodoro, Flowtime ou livre | UC08 |
| RF09 | Guardar e pesquisar ideias "para algum dia" | UC09 |
| RF10 | Ligar, desligar e ajustar cada tipo de notificação no perfil | UC10 |
| RF11 | Receber as notificações escolhidas, respeitando o horário de silêncio | UC11 |
| RF12 | Fazer anotações ligadas a uma tarefa, projeto ou ideia (segunda fase) | UC12 |

### 6.2 Não funcionais

| Código | Requisito |
|---|---|
| RNF01 | A interface é desenhada primeiro para a tela do celular. |
| RNF02 | Captura e listas funcionam sem o assistente; se ele falhar, as ideias ficam guardadas para depois. |
| RNF03 | Nenhuma sugestão do assistente é gravada como tarefa sem confirmação. |
| RNF04 | Toda resposta do assistente segue um formato fixo e é validada pela API antes de chegar à tela [R6][R7]. |
| RNF05 | Login por sessão do Django, com proteção CSRF e cookies seguros em produção. |
| RNF06 | Respostas da API não ficam em cache, porque são pessoais [H9]. |
| RNF07 | Custo de operação zero, dentro dos planos gratuitos (veja a seção 10). |
| RNF08 | Código e documentação em português. |

## 7. Entregas

1. API em Django, organizada por caso de uso, publicada na Vercel.
2. Front-end em React, publicado na Vercel e instalável na tela inicial do celular.
3. Banco de dados no Neon Postgres.
4. Integração com o assistente (Groq, com Gemini como reserva).
5. Notificações via Web Push.
6. Documentação: este escopo, o [design](design.md), os casos de uso e o README.
7. Área de estudos com anotações (segunda fase).

## 8. Fora do escopo

- Colaboração: compartilhar listas ou ideias entre contas.
- Recuperação de senha por e-mail; fica para depois que o app tiver um serviço de envio de e-mails.
- App nativo; o site instalado no celular basta.
- Integração com calendário e e-mail.
- Assistente decidindo sozinho, sem confirmação.
- Entrada de ideias por voz ou desenho dentro do app (o ditado do próprio teclado do celular continua funcionando).
- Anotações com imagens, desenhos ou arquivos anexos; na segunda fase, as anotações são de texto.

## 9. Premissas

- Os planos gratuitos da Vercel, do Neon e do Groq continuam existindo com limites parecidos com os de dezembro de 2026.
- O volume de uso de uma pessoa cabe nessas cotas, já que o assistente é chamado sob demanda e em lote, e não a cada ideia digitada.
- O usuário usa um navegador com suporte a Web Push; no iPhone, com o app adicionado à Tela de Início [N1][N2].

## 10. Restrições

- **Custo zero.** Só serviços com plano gratuito.
- **Vercel Hobby:** só para uso pessoal e não comercial [26]; o agendador roda uma vez por dia [N6]. A Vercel é a hospedagem **provisória**: o plano é migrar para outro serviço mais adiante, por isso o código não deve depender de recursos exclusivos dela.
- **Neon Free:** 1 GB de armazenamento e 100 horas de computação por mês por projeto, e o banco desliga após 5 minutos sem uso [27].
- **Cotas dos modelos de linguagem** (veja a seção 15.2), que mudaram várias vezes em 2026.
- **Stack definida:** React + Vite no front, Django + DRF na API.

## 11. Riscos iniciais

| Risco | Efeito | Resposta planejada |
|---|---|---|
| Serviço gratuito muda de regra ou acaba | App ou assistente param | Assistente com reserva (Gemini); variáveis de ambiente para trocar de serviço |
| Modelo inventa ou ignora o formato pedido | Sugestão errada ou quebrada | Formato fixo, validação na API e confirmação obrigatória [R5][R6] |
| Primeira requisição lenta com o banco desligado | Demora ao abrir o app | Verificação de conexão no Django [A9]; captura guarda o texto na tela até a API responder |
| Notificações em excesso | Mais distração, efeito oposto ao do app [N3] | Poucas, todas opcionais, com horário de silêncio |
| No plano gratuito do Gemini, o conteúdo enviado pode ser usado pelo Google [20] | Exposição das ideias | Gemini apenas como reserva; aviso nas configurações |
| Cadastro aberto na Vercel Hobby, que é para uso pessoal [26] | Uso fora das regras do plano | Hospedagem provisória; migrar antes de abrir o app para outras pessoas |
| Cadastros automáticos ou em massa | Contas falsas ocupando o banco gratuito | Limite de cadastros por minuto na API |

## 12. Critérios de aceitação

O escopo está entregue quando:

1. Abrindo o app no celular já logado, uma ideia digitada e enviada aparece guardada, e a caixa fica vazia e pronta para a próxima.
2. O assistente devolve, para cada ideia pendente, uma sugestão completa ou uma pergunta, e nada muda nas listas antes da confirmação.
3. Com o assistente desligado ou sem cota, a captura e as listas continuam funcionando.
4. A tela de hoje mostra as tarefas do dia com o motivo de cada uma, e concluir uma tarefa atualiza o progresso.
5. Cada tipo de notificação pode ser ligado e desligado no perfil, e nenhuma chega no horário de silêncio.
6. Os testes da API passam e os dois projetos rodam na Vercel sem custo.

## 13. Marcos

Sem datas definidas; a ordem é esta:

1. Estrutura inicial: API e front conversando localmente. **Concluído.**
2. Escopo, casos de uso e protótipos das telas aprovados.
3. Cadastro, login e captura de ideias (UC13, UC01 e UC02).
4. Assistente e revisão de sugestões (UC03 e UC04).
5. Hoje, semana, hábitos, foco e banco de ideias (UC05 a UC09).
6. Notificações (UC10 e UC11).
7. Publicação na Vercel.
8. Segunda fase: área de estudos (UC12).

## 14. Custo

Zero, dentro das restrições da seção 10.

## 15. Decisões técnicas

### 15.1 Como o assistente funciona

O assistente usa dois tipos de conhecimento:

- **Princípios de produtividade**, que ficam fixos e curtos nas instruções dele. Modelos de linguagem aproveitam pior a informação que fica no meio de textos longos [R3] e se distraem com informação irrelevante [R4], então menos é mais aqui.
- **As suas próprias ideias e tarefas**, buscadas por semelhança só quando ajudam, por exemplo para achar uma ideia repetida ou ligar uma ideia nova a um projeto que já existe. Buscar informação antes de responder reduziu respostas inventadas em conversas [R1][R2], mas não elimina o problema [R5].

O que mais segura o assistente é o formato da resposta. Ele responde num formato fixo, com opções fechadas para cada campo [R6][R7], e a API confere tudo antes de mostrar para você. Cada ideia volta como uma **sugestão** ou como **"preciso de você"**, com uma pergunta.

Não encontrei estudo sobre a precisão desses modelos para classificar tarefas pessoais, e é por isso que a sua confirmação é obrigatória.

### 15.2 Qual modelo usar

Os planos gratuitos mudaram várias vezes em 2026 e as fontes nem sempre concordam, então os números abaixo precisam ser conferidos no painel de cada serviço.

| Ordem | Serviço | Cota gratuita aproximada | Observação |
|---|---|---|---|
| 1 | Groq (gpt-oss-120b) | 1.000 requisições/dia [17][18] | A página oficial diz que esses números são do plano Developer |
| 2 | Gemini Flash-Lite | ~500 requisições/dia [19] | No plano gratuito, o Google usa o conteúdo para melhorar os produtos dele [20] |
| 3 | Gemini Flash | ~20 requisições/dia [19] | Melhor qualidade, cota muito baixa [21] |
| 4 | OpenRouter (modelos gratuitos) | 50 requisições/dia [22] | Os modelos gratuitos mudam sem aviso [23] |
| 5 | Cloudflare Workers AI | 10.000 "Neurons"/dia [24] | Unidade própria, difícil de converter em requisições |

A escolha foi Groq como principal e Gemini como reserva.

### 15.3 Arquitetura

```
Navegador ──► front (Vercel, React + Vite)
                 │ /api/* ── repasse ──► API (Vercel, Django + DRF)
                                            ├──► Neon Postgres
                                            └──► Groq / Gemini
```

- **Dois projetos na Vercel, um repositório.** Cada projeto aponta para uma pasta [S9].
- **Front em React + Vite**, que roda na Vercel sem configuração extra [A1].
- **API em Django com Django REST Framework.** O suporte a Python na Vercel está em disponibilidade geral [A6][A7], e o Django vira uma única função [A8]. O código da API é dividido por caso de uso: cada um tem a sua pasta em `backend/casos_de_uso/`.
- **A ponte.** O front repassa tudo que começa com `/api/` para a API [H9]. Para o navegador é um site só, então o login por sessão e a proteção CSRF do Django funcionam como em qualquer site, sem CORS [F3]. O cache desse repasse fica desligado, porque as respostas são pessoais [H9].
- **Banco Neon Postgres**, com verificação de conexão, porque o banco desliga quando fica parado [A9]. As migrations rodam pela conexão direta [A10].
- **Notificações** via Web Push [N1]. No iPhone, só funcionam com o app adicionado à Tela de Início [N1][N2]. O agendador gratuito da Vercel roda uma vez por dia [N6], o que basta para o resumo da manhã; lembretes com horário usam o cron-job.org [N7].

---

## Referências

### Formato do documento

- E1. Scope statement. *Wikipedia*. Resume a definição do PMI (*PMBOK Guide*, 5ª ed., p. 131): descrição do escopo, principais entregas, premissas e restrições. https://en.wikipedia.org/wiki/Scope_statement
- E2. Smartsheet. Project scope management. https://www.smartsheet.com/project-scope-management
- E3. Atlassian. Escopo do projeto. https://www.atlassian.com/br/work-management/project-management/project-scope

### Produtividade e psicologia

1. ALLEN, David. *Getting Things Done: The Art of Stress-Free Productivity*. 2001 (ed. revisada 2015).
2. HEYLIGHEN, F.; VIDAL, C. Getting Things Done: The science behind stress-free productivity. *Long Range Planning*, 41(6), 585–605, 2008. https://web-archive.southampton.ac.uk/cogprints.org/6289/1/Heylighen-Vidal-GTD-Science.pdf
3. RISKO, E. F.; GILBERT, S. J. Cognitive Offloading. *Trends in Cognitive Sciences*, 20(9), 676–688, 2016. https://pubmed.ncbi.nlm.nih.gov/27542527/
4. MASICAMPO, E. J.; BAUMEISTER, R. F. Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals. *Journal of Personality and Social Psychology*, 101(4), 667–683, 2011. https://pubmed.ncbi.nlm.nih.gov/21688924/
   - 4b. Sobre a meta-análise de 2025 do efeito Zeigarnik (fonte secundária): https://www.spacedaily.com/j-v-the-zeigarnik-effect-helps-explain-why-unfinished-goals-can-feel-louder-than-completed-ones-but-modern-research-suggests-the-minds-pull-toward-open-loops-is-far-more-conditional-than-the/
5. GOLLWITZER, P. M.; SHEERAN, P. Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology*, 38, 69–119, 2006. https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f
6. LOCKE, E. A.; LATHAM, G. P. Building a practically useful theory of goal setting and task motivation. *American Psychologist*, 57(9), 2002. https://home.ubalt.edu/tmitch/642/articles%20syllabus/locke%20pract%20goal%20setting%202002%20am%20psy.pdf
7. BUEHLER, R.; GRIFFIN, D.; ROSS, M. Exploring the "planning fallacy". *Journal of Personality and Social Psychology*, 67(3), 366–381, 1994. https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf
8. KRUGER, J.; EVANS, M. If you don't want to be late, enumerate. *Journal of Experimental Social Psychology*, 2004. Citado via PMI: https://www.pmi.org/learning/library/planning-fallacy-causes-solutions-project-expectations-6374
9. ZHU, M.; YANG, Y.; HSEE, C. K. The Mere Urgency Effect. *Journal of Consumer Research*, 45(3), 673–690, 2018. https://hub.jhu.edu/2018/05/31/meeting-deadlines-time-management-behaviors
10. AMABILE, T.; KRAMER, S. *The Progress Principle*. Harvard Business Review Press, 2011. https://www.library.hbs.edu/working-knowledge/how-small-wins-unleash-creativity
11. LALLY, P. et al. How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology*, 40(6), 998–1009, 2010. https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit
12. MARK, G.; GUDITH, D.; KLOCKE, U. The cost of interrupted work: More speed and stress. *CHI 2008*. https://www.ics.uci.edu/~gmark/chi08-mark.pdf
13. LEROY, S. Why is it so hard to do my work? The challenge of attention residue when switching between work tasks. *Organizational Behavior and Human Decision Processes*, 109(2), 168–181, 2009. https://ideas.repec.org/a/eee/jobhdp/v109y2009i2p168-181.html
14. BIWER, F. et al. Understanding effort regulation: Comparing "Pomodoro" breaks and self-regulated breaks. *British Journal of Educational Psychology*, 93(S2), 353–367, 2023. https://pubmed.ncbi.nlm.nih.gov/36859717/
   - 14b. SMITS, E. J. C.; WENZEL, N.; DE BRUIN, A. Investigating the Effectiveness of Self-Regulated, Pomodoro, and Flowtime Break-Taking Techniques Among Students. *Behavioral Sciences*, 15(7), 861, 2025. https://doi.org/10.3390/bs15070861
   - 14c. OGUT, E. Assessing the efficacy of the Pomodoro technique in enhancing anatomy lesson retention during study sessions: a scoping review. *BMC Medical Education*, 2025. https://bmcmededuc.biomedcentral.com/articles/10.1186/s12909-025-08001-0
15. CLAESSENS, B. J. C. et al. A review of the time management literature. *Personnel Review*, 36(2), 255–276, 2007. https://research.tue.nl/p/en/research-outputs/a-review-of-the-time-management-literature
16. AEON, B.; FABER, A.; PANACCIO, A. Does time management work? A meta-analysis, 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC7799745
   - 16b. DUNLOSKY, J. et al. Improving Students' Learning With Effective Learning Techniques. *Psychological Science in the Public Interest*, 14(1), 4–58, 2013. https://scholars.duke.edu/publication/954654. Resumo dos autores: https://www.aft.org/ae/fall2013/dunlosky

### Notificações

- N1. WebKit. Web Push for Web Apps on iOS and iPadOS. https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- N2. Apple. Sending web push notifications in web apps and browsers. https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers
- N3. KUSHLEV, K.; PROULX, J.; DUNN, E. W. "Silence Your Phones": Smartphone Notifications Increase Inattention and Hyperactivity Symptoms. *CHI 2016*.
- N4. PIELOT, M.; RELLO, L. Productive, Anxious, Lonely – 24 Hours Without Push Notifications. *MobileHCI 2017*. https://a.storyblok.com/f/329013/6bac382cdb/pielotrello2017-mhci-donotdisturb.pdf
- N6. Vercel. Cron jobs: usage and pricing. https://vercel.com/docs/cron-jobs/usage-and-pricing
- N7. cron-job.org. FAQ. https://cron-job.org/faq/

### Modelos de linguagem

- R1. SHUSTER, K. et al. Retrieval Augmentation Reduces Hallucination in Conversation. *Findings of EMNLP 2021*. https://aclanthology.org/2021.findings-emnlp.320
- R2. LEWIS, P. et al. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. *NeurIPS 2020*. https://arxiv.org/abs/2005.11401
- R3. LIU, N. F. et al. Lost in the Middle: How Language Models Use Long Contexts. *TACL*, 12, 157–173, 2024. https://aclanthology.org/2024.tacl-1.9/
- R4. SHI, F. et al. Large Language Models Can Be Easily Distracted by Irrelevant Context. *ICML 2023*. https://proceedings.mlr.press/v202/shi23a.html
- R5. HUANG, L. et al. A Survey on Hallucination in Large Language Models. https://arxiv.org/abs/2311.05232
- R6. WILLARD, B. T.; LOUF, R. Efficient Guided Generation for Large Language Models, 2023. https://arxiv.org/abs/2307.09702
- R7. Groq. Structured Outputs. https://console.groq.com/docs/structured-outputs
- 17. Groq. Rate limits. https://console.groq.com/docs/rate-limits
- 18. Grizzly Peak Software. Groq API Free Tier Limits in 2026. https://www.grizzlypeaksoftware.com/articles/p/groq-api-free-tier-limits-in-2026-what-you-actually-get-uwysd6mb
- 19. AI Free API. Gemini API rate limits per tier. https://www.aifreeapi.com/en/posts/gemini-api-rate-limits-per-tier
- 20. Google. Gemini API pricing. https://ai.google.dev/gemini-api/docs/pricing
- 21. Artificial Analysis. Gemini 3.5 Flash vs gpt-oss-120b. https://artificialanalysis.ai/models/comparisons/gemini-3-5-flash-vs-gpt-oss-120b
- 22. OpenRouter. Limits. https://openrouter.ai/docs/api-reference/limits
- 23. OpenRouter. Free LLM APIs compared. https://openrouter.ai/blog/tutorials/free-llm-apis-compared/
- 24. Cloudflare. Workers AI pricing. https://developers.cloudflare.com/workers-ai/platform/pricing/

### Infraestrutura

- 26. Vercel. Hobby plan. https://vercel.com/docs/plans/hobby
- 27. Neon. Free plan. https://neon.com/docs/introduction/free-plan
- A1. Vercel. Frontend frameworks. https://vercel.com/docs/frameworks/frontend
- A6. Vercel. Python runtime. https://vercel.com/docs/functions/runtimes/python
- A7. Vercel. Python on Vercel is now generally available. https://vercel.com/changelog/python-on-vercel-is-now-generally-available
- A8. Vercel. Django. https://vercel.com/docs/frameworks/full-stack/django
- A9. Neon. Django. https://neon.com/docs/guides/django
- A10. Neon. Django migrations. https://neon.tech/docs/guides/django-migrations
- F3. TestDriven.io. Django session-based auth for single page apps. https://testdriven.io/blog/django-spa-auth/
- H9. Vercel. Rewrites. https://vercel.com/docs/routing/rewrites
- S9. Vercel. Monorepos. https://vercel.com/docs/monorepos

Algumas fontes sobre cotas gratuitas são blogs e diretórios, não documentos oficiais. Usei essas fontes porque os próprios serviços nem sempre publicam esses números com clareza.