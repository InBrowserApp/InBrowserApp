## Centralize elementos com CSS Flexbox

Escolha o exemplo centralizado e copie o CSS. Aplique a classe `.container` ao elemento pai ou substitua o seletor pelo seu. Seus filhos diretos se tornam itens flex. Para centralizar verticalmente um formulário de login, dê altura extra ao pai, por exemplo `min-height: 100dvh` para uma tela inteira.

Com `flex-direction: row` na escrita horizontal, `justify-content` distribui o espaço horizontalmente e `align-items` posiciona os itens verticalmente. Ao mudar para `column`, os eixos se invertem. O início de uma linha segue a direção do texto do documento. Inverter uma linha muda a ordem visual, mas a navegação por teclado mantém a ordem do documento.

## Distribua uma barra de ferramentas ou quebre etiquetas em linhas

Para uma barra com dois grupos, `space-between` os empurra para extremidades opostas quando há espaço disponível. Um `gap` de 12px mantém pelo menos 12 pixels entre itens vizinhos. Ele não adiciona espaçamento interno ao redor do contêiner. Se os filhos crescerem para preencher todo o espaço, mudar `justify-content` pode não ter efeito visível.

Experimente o exemplo com quebra de linha e altere a quantidade de itens. Com `flex-wrap: wrap`, os itens passam para uma nova linha quando deixam de caber. Use `align-content` para posicionar as linhas como grupo quando houver espaço extra no eixo transversal. Ele não tem efeito com `nowrap`.

Cada linha flex distribui o espaço independentemente. Se cartões precisarem se alinhar em colunas ao longo de várias linhas, experimente o [gerador CSS Grid](/pt/tools/css-grid-generator/).
