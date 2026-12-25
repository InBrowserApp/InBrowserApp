## Como extrair links de HTML

Cole o código de um artigo, menu de navegação ou modelo de e-mail, ou abra um arquivo HTML UTF-8 de até 2 MiB. O extrator lista links na ordem do documento, inclusive duplicados. Ele lê a marcação localmente sem carregar imagens, executar scripts ou abrir links.

Use **Copiar URLs** para obter um destino por linha. Escolha **Baixar CSV** para examinar destinos, textos dos links e valores `rel` em uma planilha. Links repetidos permitem comparar os rótulos de um mesmo destino.

## Converter links relativos em URLs completas

Por exemplo, cole este link e informe `https://example.org/docs/start` como URL da página original.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

O destino é `https://example.org/prices`, o texto do link é `Pricing` e a relação é `nofollow`. Se o primeiro `<base href>` do HTML for válido, ele terá precedência. Sem endereço base, links relativos permanecem relativos.

## Quais links são incluídos?

O extrator lê valores `href` não vazios de `<a>` e `<area>`. Inclui links da web, fragmentos, e-mail e telefone. Ignora outros esquemas como `javascript:` e `data:`. Links de imagem podem usar texto alternativo. Os rótulos vêm do código e podem diferir da página renderizada.

Links criados apenas por scripts não aparecem no HTML estático. Para texto simples ou Markdown, use [Extrair URLs de um texto](/pt/tools/url-extractor/). Para ler os parágrafos ao redor, use [Conversor de HTML para texto](/pt/tools/html-to-text-converter/).
