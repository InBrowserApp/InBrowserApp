## Come generare un indice Markdown

Incolla un README o apri un file Markdown locale. L’elenco con i link si aggiorna mentre modifichi il documento. Copia l’indice e incollalo vicino all’inizio del documento Markdown. Le intestazioni H1 sono escluse per impostazione predefinita, così il titolo del documento rimane fuori dall’elenco. Imposta H3 come livello massimo per ottenere un indice più breve da un documento lungo. Il Markdown rimane nel browser.

```markdown
- [Getting started](#getting-started)
  - [Install](#install)
  - [Configure](#configure)
- [FAQ](#faq)
```

## Come funzionano i link alle intestazioni su GitHub

Le voci riprendono il testo delle intestazioni che iniziano con # o sono sottolineate con segni di uguale o trattini. Le intestazioni dentro i blocchi di codice delimitati vengono ignorate. I link seguono le regole di GitHub, conservano le lettere non latine e aggiungono un suffisso numerico alle ancore ripetute. Cambiando i livelli delle intestazioni visibili, i link continuano a puntare alle stesse sezioni. Genera di nuovo l’elenco dopo aver rinominato o riordinato le intestazioni.
