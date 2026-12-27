## Formatar uma notificação de app do Slack

Cole o Markdown de uma nota de lançamento, issue ou relatório. Copie o texto mrkdwn para um campo da API do Slack que o aceite ou escolha **Seção JSON** para uma única seção do Block Kit. Adicione esse objeto ao array `blocks` do payload. O conversor funciona localmente. Ele não publica mensagens nem abre links.

O Slack usa formatos diferentes em lugares diferentes. O editor de mensagens pode exibir a sintaxe da API literalmente. Se o app já usa um [bloco Markdown](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), ele pode aceitar Markdown padrão diretamente.

## O que muda em mrkdwn?

- `**Ready**` vira `*Ready*`. Títulos viram linhas em negrito, o itálico usa sublinhados e o tachado usa um til em cada lado.
- `[Docs](https://example.org/guide)` vira `<https://example.org/guide|Docs>`. Links HTTP, HTTPS e mailto usam a sintaxe do Slack. Links relativos precisam de uma URL absoluta para serem clicáveis.
- Listas usam marcadores, números ou símbolos de tarefa. Tabelas viram texto simples em um bloco de código. Imagens usam seu texto alternativo e link. HTML bruto é exibido como texto.

O conversor escapa os caracteres literais `&`, `<` e `>` para que um texto como `<@U123>` não vire uma menção manual. O Slack não tem um equivalente exato para todos os recursos de Markdown. Confira ênfases aninhadas, caracteres de formatação literais e código com crases antes de enviar.

## Qual é o limite de uma seção?

Um [bloco section](https://docs.slack.dev/reference/block-kit/blocks/section-block/) aceita até 3.000 caracteres de texto. O contador mede o mrkdwn convertido, incluindo sequências de escape, antes da codificação JSON. A opção JSON define `verbatim` como `true` para limitar a análise automática. Consulte a [formatação de texto do Slack](https://docs.slack.dev/messaging/formatting-message-text/) para saber mais.

Para uma mensagem maior, divida o Markdown entre parágrafos. Use o [conversor de Markdown para texto](/pt/tools/markdown-to-text-converter/) para obter texto simples ou examine a origem na [prévia de Markdown](/pt/tools/markdown-previewer/).
