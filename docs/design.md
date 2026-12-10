# Design do Rascunho

Este documento registra as decisões visuais do app e de onde cada uma veio. Assim como no [escopo](escopo.md), o que tem fonte aparece com a referência entre colchetes, e o que é escolha de design está dito como escolha.

> Situação: aprovado. Base visual em Material 3, implementada com Konsta UI.

---

## 1. Base: Material Design 3

Em vez de inventar cores, botões e ícones do zero, o Rascunho usa o **Material Design 3 (M3)**, o sistema de design do Google. Os motivos:

- **Cores com regra.** O M3 gera a paleta inteira a partir de uma única cor, chamada de cor semente. Dela saem cinco paletas tonais, e cada tom tem um papel fixo na interface: cor principal, fundos, bordas, texto [D1]. Cada par "fundo + texto em cima" já sai com contraste acessível [D1].
- **Pensado para celular.** Os componentes (barra de navegação inferior, botão flutuante, chips, interruptores) nasceram para telas de toque.
- **Componentes e ícones prontos e documentados**, o que evita botões "esquisitos" feitos à mão.
- **Tema escuro gerado pelo mesmo algoritmo**, sem precisar escolher outras cores.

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

## 3. Cor semente

**`#6B5FD3`**, um violeta suave. É uma escolha de design: ela vem da direção "pastel" aprovada como ponto de partida, e não de estudo.

A paleta foi gerada com a biblioteca oficial do Google, `material-color-utilities`, usando a variante *Tonal Spot*, que é a padrão do M3 [D11].

## 4. Tokens de cor

### Tema claro

| Papel | Cor | Uso |
|---|---|---|
| `primary` | `#5D5791` | Botão principal, item ativo, barras de progresso |
| `onPrimary` | `#FFFFFF` | Texto sobre `primary` |
| `primaryContainer` | `#E4DFFF` | Destaques suaves (cartão do assistente, botão Organizar) |
| `onPrimaryContainer` | `#454077` | Texto sobre `primaryContainer` |
| `secondaryContainer` | `#E4DFF9` | Indicador da navegação, botão tonal, chip selecionado |
| `onSecondaryContainer` | `#474459` | Texto sobre `secondaryContainer` |
| `tertiaryContainer` | `#FFD8E8` | Tipo "projeto" |
| `onTertiaryContainer` | `#613B4E` | Texto sobre `tertiaryContainer` |
| `errorContainer` | `#FFDAD6` | Aviso "preciso de você" |
| `onErrorContainer` | `#93000A` | Texto sobre `errorContainer` |
| `surface` | `#FCF8FF` | Fundo do app |
| `onSurface` | `#1C1B20` | Texto principal |
| `onSurfaceVariant` | `#47464F` | Texto secundário e ícones |
| `surfaceContainer` | `#F1ECF4` | Barra de navegação, cartões |
| `surfaceContainerHighest` | `#E5E1E9` | Campo de texto, trilho das barras |
| `outline` | `#787680` | Bordas de botões e interruptores |
| `outlineVariant` | `#C9C5D0` | Divisórias e bordas de chips |

### Tema escuro

| Papel | Cor |
|---|---|
| `primary` / `onPrimary` | `#C6BFFF` / `#2E295F` |
| `primaryContainer` / `onPrimaryContainer` | `#454077` / `#E4DFFF` |
| `secondaryContainer` / `onSecondaryContainer` | `#474459` / `#E4DFF9` |
| `tertiaryContainer` / `onTertiaryContainer` | `#613B4E` / `#FFD8E8` |
| `errorContainer` / `onErrorContainer` | `#93000A` / `#FFDAD6` |
| `surface` / `onSurface` | `#131318` / `#E5E1E9` |
| `onSurfaceVariant` | `#C9C5D0` |
| `surfaceContainer` | `#201F25` |
| `surfaceContainerHighest` | `#35343A` |
| `outline` / `outlineVariant` | `#928F99` / `#47464F` |

### Cores por tipo de item

Os tipos de item ganharam cores próprias. Elas foram geradas pelo recurso de cores personalizadas do M3, que puxa cada cor levemente para o tom da cor semente para que combinem entre si [D11].

| Tipo | Contêiner claro / texto | Contêiner escuro / texto |
|---|---|---|
| Tarefa | `#DEE0FF` / `#00115A` | `#1837B5` / `#DEE0FF` |
| Projeto | `tertiaryContainer` | `tertiaryContainer` |
| Hábito | `#64FCBF` / `#002114` | `#005138` / `#64FCBF` |
| Algum dia | `#FFDCC5` / `#301400` | `#703800` / `#FFDCC5` |

### Contraste medido

Os valores foram calculados com a fórmula da WCAG.

| Par | Claro | Escuro |
|---|---|---|
| `primary` / `onPrimary` | 6,49:1 | 7,69:1 |
| `primaryContainer` / `onPrimaryContainer` | 7,23:1 | 7,23:1 |
| `surface` / `onSurface` | 16,31:1 | 14,35:1 |
| `surface` / `onSurfaceVariant` | 8,87:1 | 10,92:1 |
| `surface` / `outline` | 4,26:1 | 5,83:1 |
| Contêineres dos tipos / texto | ≥ 13,2:1 | ≥ 7,2:1 |

Todos os pares de texto passam dos 4,5:1. A borda (`outline`) passa dos 3:1 exigidos para componentes [D4].

## 5. Tipografia

**Roboto**, a fonte padrão do M3, com a escala de tipos do próprio sistema [D12]:

| Estilo | Uso no app |
|---|---|
| Title Large (22 px) | Títulos de tela |
| Body Large (16 px) | Itens de lista, texto da ideia |
| Body Medium (14 px) | Textos de apoio |
| Label Large (14 px, peso 500) | Botões e chips |
| Label Medium (12 px, peso 500) | Rótulos de seção, navegação |

## 6. Ícones

**Material Symbols**, no estilo *Rounded*, que combina com o tom suave da paleta [D13]. O item ativo da navegação usa o ícone preenchido; os demais usam o contorno.

## 7. Componentes por tela

| Tela | Componentes do M3 |
|---|---|
| Captura | Campo de texto preenchido, botão flutuante estendido ("Organizar"), lista, barra de navegação |
| Revisar | Indicador de progresso, chips, botões de texto, contorno e preenchido, cartão de erro para "preciso de você" |
| Hoje | Lista com marcadores, chips de filtro para hábitos |
| Semana | Botão tonal, cartões com progresso |
| Foco | Tema escuro, botões segmentados para o ritmo (Pomodoro, Flowtime, livre), indicador circular, botões contorno e preenchido |
| Pausa | Fundo em `primaryContainer`, para diferenciar da tela de foco |
| Anotações (segunda fase) | Chip do item ligado, cartões com contorno, botão flutuante para nova anotação |
| Notificações | Lista com interruptores |

## 8. Navegação

A barra inferior tem quatro destinos:

| Aba | Ícone | O que reúne |
|---|---|---|
| Capturar | `edit_note` | Caixa de ideias e ideias recentes (UC02) |
| Hoje | `today` | Tarefas e hábitos do dia (UC05, UC07) |
| Semana | `date_range` | Plano e revisão da semana (UC06) |
| Caderno | `menu_book` | Ideias "para algum dia" (UC09) e anotações de estudo (UC12), separadas por chips de filtro |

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
