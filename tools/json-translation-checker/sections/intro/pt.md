## Comparar dois arquivos de idioma JSON

Cole o texto original no campo de origem e o texto traduzido no campo de tradução, ou abra dois arquivos JSON UTF-8. Em telas pequenas, a origem aparece primeiro. O relatório é atualizado durante a edição. Escolha uma categoria para filtrar a lista e copie todos os resultados correspondentes, inclusive os que estão além das linhas visíveis. Os dois arquivos permanecem no navegador.

## Encontrar chaves de tradução ausentes

Se a origem contém `{"menu":{"save":"Save"}}` e a tradução contém `{"menu":{}}`, o caminho ausente é `$["menu"]["save"]`. Uma chave chamada `menu.save` aparece como `$["menu.save"]`. Maiúsculas e minúsculas são diferenciadas. Os índices dos arrays começam em zero. Se um grupo inteiro estiver ausente, o relatório o lista uma única vez.

Uma chave extra aparece apenas na tradução. Uma tradução em branco é uma string vazia ou composta apenas por espaços quando a origem contém texto. Substituir uma string por número, objeto, array ou `null` altera seu tipo. Chaves duplicadas no mesmo objeto devem ser corrigidas antes da comparação.

## Verificar espaços reservados em mensagens traduzidas

Alterar `Hello, {{name}}!` para `Bonjour, {{nom}} !` também altera a variável que o aplicativo procura. O verificador compara espaços reservados simples como `{{name}}`, `{count}` e `{0}`. Eles podem mudar de posição, mas os nomes, o estilo das chaves e o número de ocorrências devem corresponder.

Alterações comuns na redação são ignoradas. Revise separadamente a gramática, as regras de plural e as mensagens ICU complexas. Para comparar todos os valores, use [JSON Diff Path](/pt/tools/json-diff-path/). Para arquivos de tradução bilíngues, use o [verificador de traduções XLIFF / PO](/pt/tools/xliff-po-translation-checker/).
