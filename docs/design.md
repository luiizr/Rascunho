# Design do Rascunho

Este documento registra as decisões visuais do app e de onde cada uma veio. Assim como no [escopo](escopo.md), o que tem fonte aparece com a referência entre colchetes, e o que é escolha de design está dito como escolha.

> Situação: em revisão. Base visual nova, vinda do design gerado no Stitch (seção 3), com os princípios do Material 3 e os casos de uso valendo acima do visual.

---

## 1. Base: Material Design 3

Em vez de inventar cores, botões e ícones do zero, o Rascunho usa o **Material Design 3 (M3)**, o sistema de design do Google. Os motivos:

- **Cores com regra.** O M3 gera a paleta inteira a partir de uma única cor, chamada de cor semente. Dela saem cinco paletas tonais, e cada tom tem um papel fixo na interface: cor principal, fundos, bordas, texto [D1]. Cada par "fundo + texto em cima" já sai com contraste acessível [D1].
- **Pensado para celular.** Os componentes (barra de navegação inferior, botão flutuante, chips, interruptores) nasceram para telas de toque.
- **Componentes e ícones prontos e documentados**, o que evita botões "esquisitos" feitos à mão.
- **Tema escuro gerado pelo mesmo algoritmo**, sem precisar escolher outras cores.

Com a troca de visual da seção 3, as cores deixaram de vir do algoritmo do M3, mas os princípios abaixo continuam valendo.

## 2. Princípios que guiam as telas

### Hierarquia visual

Hierarquia visual é organizar os elementos para que o olho os encontre na ordem de importância. Ela se constrói com tamanho, cor, contraste, espaçamento e posição [D2][D3]. No Rascunho, cada tela tem **um** elemento principal: a caixa de texto na captura, a sugestão na revisão, a lista na tela de hoje.

A cor nunca é o único sinal de nada, porque pessoas com daltonismo podem não perceber a diferença [D2]. Por isso todo tipo de item tem também ícone e nome.

### Contraste

As regras da WCAG 2.2, a norma de acessibilidade da web, pedem:

- **Texto:** pelo menos 4,5:1 de contraste com o fundo. Texto grande pode ter 3:1 [D4].
- **Componentes e ícones com significado:** pelo menos 3:1 [D4].

Os valores medidos da paleta do Rascunho estão na seção 4.

### Tamanho de toque

- **WCAG 2.2:** alvo mínimo de 24 × 24 px [D5].
- **Material:** recomenda 48 × 48 dp, cerca de 9 mm [D6].
- **Apple:** recomenda 44 × 44 pt [D7].

O Rascunho segue os 48 px do Material em tudo que é tocável.

### O que ficou de fora, e por quê

- **Psicologia das cores** ("azul acalma", "vermelho dá urgência"). A principal revisão sobre o tema diz que a área ainda é incipiente e que faltam estudos antes de recomendar aplicações práticas [D8][D9]. Então a cor do Rascunho foi escolhida por gosto e coerência, não por um suposto efeito no humor.
- **Regra 60-30-10.** É uma regra prática que vem da decoração de interiores, sem origem documentada nem estudo que a teste em interfaces [D10]. O M3 já define onde cada cor entra, então ela não é necessária.

## 3. Origem do visual atual

O primeiro visual usava a paleta gerada pelo Material 3 a partir da cor semente `#6B5FD3`. Em 11/12/2026, o visual foi trocado por uma base gerada no **Stitch**, uma ferramenta de design do Google, a partir de uma descrição do app. É uma escolha de gosto, não de estudo.

Do Stitch, foram aproveitados:

- fundo cinza bem claro com cartões brancos de borda fina e sombra leve;
- uma única cor de destaque, índigo, para as ações principais;
- títulos em Plus Jakarta Sans e texto em Inter;
- campo de captura em cartão com botão "Salvar" visível;
- botão de organizar em largura total, perto do polegar;
- tela de espera enquanto o assistente trabalha;
- a ilustração da pessoa organizando os pensamentos, usada na espera e na captura vazia. Ela foi convertida para WebP (de 937 KB para 19 KB) e tem as bordas esfumadas para se misturar ao fundo. A licença de imagens geradas pelo Stitch não foi conferida; o uso é decisão do autor do projeto.

Ficou de fora o que contraria os casos de uso:

| No Stitch | Por que ficou de fora |
|---|---|
| Organizar leva direto a um painel pronto | O assistente só sugere; tudo passa pela revisão (UC03, UC04) |
| Categorias Trabalho / Pessoal / Ideias criadas pela IA | Os tipos são fixos: tarefa, projeto, hábito e algum dia (UC03) |
| Prioridade única Alta / Média / Baixa | Importância e urgência são separadas (UC03, UC05) |
| Abas Inbox / Organizado / Ajustes | As abas são Capturar, Hoje, Semana e Caderno (seção 8) |
| Barra com porcentagem e etapas na espera | A API faz um pedido só e não sabe o progresso; a barra não finge porcentagem |
| Botão de microfone e editar ideia solta | Não estão no escopo nem no UC02 |
| Cores coral e âmbar nas prioridades | A cor já identifica o tipo do item; importância e urgência aparecem só como texto, numa frase só ("Importante, sem pressa"), para uma não parecer contradizer a outra |

## 4. Tokens de cor

Definidos em `frontend/src/index.css`. Os valores vêm do Stitch, exceto os marcados como ajustados.

| Token | Cor | Uso |
|---|---|---|
| `fundo` | `#F8F9FA` | Fundo do app |
| `cartao` | `#FFFFFF` | Cartões, campos, barra de navegação |
| `recuo` | `#F3F4F5` | Áreas rebaixadas, como "Você anotou" |
| `borda` | `#C7C4D8` | Borda decorativa de cartões |
| `borda-campo` | `#8A8899` (ajustado) | Borda de campos de formulário |
| `texto` | `#191C1D` | Texto principal |
| `texto-suave` | `#464555` | Texto secundário, rótulos, ícones |
| `texto-apoio` | `#6A687A` (ajustado) | Horários, dicas, texto de exemplo nos campos |
| `primaria` | `#4F46E5` | Botão principal, aba ativa, progresso |
| `primaria-forte` | `#3525CD` | Texto sobre `primaria-suave`, botão pressionado |
| `primaria-suave` | `#E2DFFF` | Etiquetas, botão secundário, aba ativa |
| `atencao` / `atencao-suave` | `#92002A` / `#FFDADB` | Cartão "preciso de você" |
| `erro` / `erro-suave` | `#93000A` / `#FFDAD6` | Mensagens de erro |

O Stitch usava `#777587` para horários e texto de exemplo, e esse tom dá 4,49:1 no cartão branco e 4,26:1 no fundo, abaixo dos 4,5:1 [D4]. Ele foi escurecido para `#6A687A`. A borda de campo foi escolhida para passar dos 3:1 exigidos para componentes [D4]; a borda decorativa dos cartões não precisa, porque o cartão não é um controle.

### Cores por tipo de item

Os tons vêm da paleta do Stitch, menos o verde do hábito, derivado do verde de "concluído" citado no guia de estilo dele. O nome do tipo sempre aparece junto da cor.

| Tipo | Fundo / texto | Contraste |
|---|---|---|
| Tarefa | `#E2DFFF` / `#3323CC` | 7,20:1 |
| Projeto | `#FFDDB8` / `#653E00` | 7,26:1 |
| Hábito | `#D1FAE5` / `#065F46` | 6,78:1 |
| Algum dia | `#EDEEEF` / `#464555` | 8,06:1 |

### Contraste medido

Calculado com a fórmula da WCAG e conferido no navegador, nas cores que o app realmente aplica.

| Par | Contraste |
|---|---|
| `texto` sobre `fundo` / `cartao` | 16,26:1 / 17,14:1 |
| `texto-suave` sobre `cartao` / `fundo` | 9,36:1 / 8,88:1 |
| `texto-apoio` sobre `cartao` / `fundo` / `recuo` | 5,42:1 / 5,14:1 / 4,92:1 |
| Branco sobre `primaria` | 6,29:1 |
| `primaria-forte` sobre `primaria-suave` | 7,07:1 |
| `atencao` sobre `atencao-suave` | 7,23:1 |
| `erro` sobre `erro-suave` | 7,24:1 |
| `borda-campo` sobre `cartao` / `recuo` | 3,46:1 / 3,15:1 |

As abas ainda não implementadas aparecem desativadas, com opacidade reduzida. Componentes desativados não entram na exigência de contraste da WCAG [D4].

O tema escuro ainda não foi definido para a base nova.

Todo elemento clicável mostra o cursor de mãozinha. O Tailwind v4 tirou esse cursor dos botões por padrão, então ele volta por uma regra em `frontend/src/index.css`, a mesma sugerida no guia de atualização do Tailwind [D24].

## 5. Tipografia

Fontes servidas pelo próprio app, pelos pacotes do Fontsource, ambas com licença OFL 1.1 [D22][D23].

| Fonte | Uso |
|---|---|
| Plus Jakarta Sans, peso 600 e 700 | Títulos de tela (22 a 32 px) e destaques, como a próxima ação |
| Inter, peso 400, 500 e 600 | Todo o resto: texto (14 a 16 px), rótulos (12 a 14 px), botões |

O tema Material do Konsta aplica a Roboto no app todo pela variável `--font-material`; ela foi apontada para a Inter.

## 6. Ícones

**Material Symbols**, no estilo *Rounded*, que combina com o tom suave da paleta [D13]. O item ativo da navegação usa o ícone preenchido; os demais usam o contorno. O símbolo do app é o ícone `stylus_note`.

## 7. Componentes

Componentes próprios, em `frontend/src/componentes/`, montados com Tailwind sobre os tokens da seção 4:

| Componente | O que faz |
|---|---|
| `Botao` | Três variantes: principal, suave e texto. Sempre com 48 px de altura |
| `Campo`, `CampoDeTexto`, `CampoDeEscolha` | Rótulo sempre visível em cima, ajuda e erro ligados ao campo para leitores de tela |
| `ChipDoTipo` | Etiqueta com nome e cor do tipo de item |
| `BarraDeNavegacao` | As quatro abas da seção 8 |
| `AguardandoAssistente` | Tela de espera do UC03, com barra sem porcentagem que fica parada para quem pediu menos movimento ao sistema |

Do Konsta UI continuam a folha que sobe de baixo (editor de sugestão), o menu do perfil, os avisos e o indicador de carregamento.

| Tela | Como ficou |
|---|---|
| Entrar / Criar conta | Cartão branco com os campos e o botão principal |
| Captura | Cartão de captura com "Salvar", cartão de sugestões pendentes, lista de ideias em cartões, botão "Organizar com o assistente" fixo acima das abas |
| Revisar | Contador "x de N" e barra de progresso, "Você anotou", cartão da sugestão com chip do tipo, ações Aceitar, Editar, "Não, obrigado" e Descartar; cartão "Preciso de você" com campo de resposta |
| Editar sugestão | Folha com o tipo em quatro botões, campos lado a lado para importância, urgência, quando e minutos |
| Hoje | Data do dia, filtros em chips com a quantidade pendente, cartão de progresso (só no filtro Hoje), tarefas com caixa de marcar, motivo, projeto, prioridade e duração, botão para mudar o período, e as concluídas hoje separadas embaixo |

## 8. Navegação

A barra inferior tem três destinos:

| Aba | Ícone | O que reúne |
|---|---|---|
| Capturar | `edit_note` | Caixa de ideias e ideias recentes (UC02) |
| Hoje | `today` | Tarefas de todos os períodos, separadas por filtros (Hoje, Esta semana, Próxima semana, Sem data, Hábitos), e o acesso à revisão semanal (UC05, UC06, UC07) |
| Caderno | `menu_book` | Ideias "para algum dia" (UC09) e anotações de estudo (UC12), separadas por chips de filtro |

Em 11/12/2026, a aba Semana saiu e virou um filtro dentro de Hoje, por decisão do autor. Ver a semana é só filtrar; a revisão semanal (UC06) é um momento à parte, de olhar o que ficou para trás e replanejar, por isso entra como um botão na aba Hoje, e não como filtro.

Ideias e anotações dividem a mesma aba porque as duas são coisas guardadas para consultar depois, e não tarefas do dia. Essa é uma escolha de design.

## 9. Biblioteca de componentes para o React

**Decisão: Konsta UI**, aprovada depois da prova de conceito na tela de captura.

Versões e datas conferidas no registro do npm em 10/12/2026.

| Biblioteca | Versão (data) | Material 3? | Como entra no React | Pontos de atenção |
|---|---|---|---|---|
| **MUI (Material UI)** | 9.6.0 (nov/2026) | Não. A documentação ainda marca os componentes como Material Design 2, e os anúncios da v9 e de 2026 não falam em Material 3 [D15][D16] | Componentes React nativos | Visual diferente dos protótipos aprovados; seria preciso refazer o tema inteiro |
| **Material Web** (Google) | 2.5.0 (jul/2026) | Sim, é a implementação oficial | Web Components | Em modo de manutenção, sem novos recursos previstos [D14] |
| **mdui** | 2.1.5 (jul/2026) | Sim, Material 3 completo, com cores geradas a partir de uma cor semente [D17] | Web Components. A documentação pede eventos via `ref` [D18], mas o React 19 já aceita eventos de Web Components direto no JSX [D19] | Mantido por uma única pessoa; documentação pensada primeiro em chinês |
| **Konsta UI** | 5.6.0 (nov/2026) | Tema "Material 2025", que gera as cores a partir de uma cor da marca [D20] | Componentes React nativos, feitos para celular | Exige Tailwind CSS v4. Não encontrei confirmação de que segue o Material 3 à risca. Lançamentos mensais em 2026 [D21] |
| **Componentes próprios** com Base UI | 1.9.0 (out/2026) | Os tokens da seção 4 aplicados à mão | Componentes React sem estilo, com acessibilidade pronta | Mais trabalho para montar cada componente |

**Por que o Konsta UI:** Ele é React de verdade, foi feito para celular, está ativo e gera as cores a partir da mesma cor semente. O risco era o tema dele não bater exatamente com o Material 3 dos protótipos; a prova de conceito abaixo mostrou que a diferença é pequena.

**Alternativa:** mdui, se a fidelidade ao Material 3 pesar mais que a integração com o React.

### Resultado da prova de conceito

A tela de captura (`frontend/src/telas/Captura.tsx`) foi montada com componentes do Konsta UI e testada no navegador, em tamanho de celular (375 × 812 px):

- **Componentes usados:** barra superior, campo de texto, lista, botão flutuante e barra de navegação. Eles seguem o visual dos protótipos aprovados.
- **Funcionamento:** digitar uma ideia e apertar Enter adiciona a ideia no topo da lista e limpa o campo.
- **Cores:** o Konsta gera as cores com a mesma biblioteca do Google, na variante *Tonal Spot*, mas com a especificação de 2025. Por isso os tons saem um pouco diferentes dos da seção 4. Medidos no app, os pares principais continuam acima de 4,5:1: `primary` com texto branco dá 6,41:1, `primaryContainer` com seu texto dá 6,10:1 e o texto secundário sobre o fundo dá 6,06:1. A borda (`outline`) dá 4,06:1, acima dos 3:1 exigidos.
- **Papéis que faltam:** o Konsta não expõe `tertiary`, `error` nem as cores por tipo. Eles entram como cores extras do Tailwind em `frontend/src/index.css`, com os valores da seção 4.
- **Ícones:** a fonte completa do Material Symbols tem mais de 5 MB, pesada demais para celular. O app usa os SVGs individuais (`@material-symbols/svg-400`) e importa só os ícones necessários.
- **Ícone trocado:** o ícone `auto_awesome` não existe no pacote de SVGs, então o assistente usa `wand_stars`.

---

## Referências

- D1. Android Developers. Color system (Material 3). https://developer.android.com/design/ui/mobile/guides/styles/color
- D2. Nielsen Norman Group. Visual Hierarchy in UX: Definition. https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- D3. Nielsen Norman Group. 5 Principles of Visual Design in UX. https://www.nngroup.com/articles/principles-visual-design/
- D4. W3C. Understanding SC 1.4.3: Contrast (Minimum). https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html. Veja também WebAIM, WCAG 2.2: https://webaim.org/standards/wcag/wcag22
- D5. W3C. What's New in WCAG 2.2 (2.5.8 Target Size Minimum). https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- D6. Google. Touch target size (Android Accessibility Help). https://support.google.com/accessibility/android/answer/7101858
- D7. Fonte secundária para o valor da Apple: Smashing Magazine. Finger-Friendly Design: Ideal Mobile Touchscreen Target Sizes. https://www.smashingmagazine.com/2012/02/finger-friendly-design-ideal-mobile-touchscreen-target-sizes/ (não consultei as diretrizes da Apple diretamente).
- D8. ELLIOT, A. J.; MAIER, M. A. Color Psychology: Effects of Perceiving Color on Psychological Functioning in Humans. *Annual Review of Psychology*, 65, 95–120, 2014. https://pubmed.ncbi.nlm.nih.gov/23808916/
- D9. ELLIOT, A. J. Color and psychological functioning: a review of theoretical and empirical work. *Frontiers in Psychology*, 6:368, 2015. https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00368/full
- D10. Apartment Therapy. How Design Pros Use the 60-30-10 Rule. https://www.apartmenttherapy.com/interior-design-rule-60-30-10-explained-37504313 (fonte de prática, não de pesquisa).
- D11. Google. material-color-utilities: Make schemes. https://github.com/material-foundation/material-color-utilities/blob/main/make_schemes.md
- D12. Android Developers. Typography (Compose Material 3), que confirma os estilos Label. https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography. Os tamanhos de Title e Body vêm de fonte secundária: https://astordev.github.io/articles/material-typography
- D13. Google Fonts. Material Symbols. https://fonts.google.com/icons
- D14. Material Web. MWC is in maintenance mode (discussão #5642). https://github.com/material-components/material-web/discussions/5642
- D15. MUI. Introducing Material UI v9 (abr/2026). https://mui.com/blog/introducing-material-ui-v9/
- D16. MUI. Supported components. https://mui.com/getting-started/supported-components/
- D17. mdui. Repositório no GitHub. https://github.com/zdhxiong/mdui
- D18. mdui. Integrate with React. https://www.mdui.org/en/docs/2/frameworks/react
- D19. React. Componentes do React DOM: eventos de custom elements. https://react.dev/reference/react-dom/components. Exemplos: https://frontendmasters.com/blog/react-19-and-web-component-examples/
- D20. Konsta UI. Colors. https://konstaui.com/react/colors
- D21. Konsta UI. Release notes. https://konstaui.com/release-notes
- D22. Fontsource. Inter (pacote `@fontsource/inter`, licença OFL-1.1). https://fontsource.org/fonts/inter
- D23. Fontsource. Plus Jakarta Sans (pacote `@fontsource/plus-jakarta-sans`, licença OFL-1.1). https://fontsource.org/fonts/plus-jakarta-sans
- D24. Tailwind CSS. Upgrade guide, seção "Buttons use the default cursor". https://tailwindcss.com/docs/upgrade-guide
