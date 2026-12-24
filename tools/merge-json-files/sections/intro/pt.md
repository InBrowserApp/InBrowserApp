## Combine arquivos JSON em ordem

Escolha dois ou mais arquivos JSON UTF-8. Cada arquivo deve conter um valor JSON completo. Mova os arquivos para definir a ordem ou ordene por nome para colocar `part2.json` antes de `part10.json`. Confira a prévia e copie o resultado ou baixe `merged.json`. O processamento permanece no navegador.

## Mescle arrays e objetos aninhados

Para páginas separadas de uma resposta de API, combinar `[1, 2]` e `[2, 3]` resulta em `[1, 2, 2, 3]`. A ordem e as duplicatas são preservadas. Arrays dentro de objetos seguem a mesma regra.

Em arquivos de configuração, os objetos são mesclados chave por chave. Combinar `{"ui":{"theme":"light","size":12}}` com `{"ui":{"theme":"dark"}}` mantém `size` em 12 e altera `theme` para `"dark"`. Quando os valores correspondentes não são dois arrays nem dois objetos, prevalece o posterior. Isso inclui `null`, que substitui o valor anterior em vez de excluir a chave. Confira o número de substituições antes de baixar.

## Mantenha cada documento separado

Escolha **um item de array por arquivo** para manter cada valor raiz intacto, incluindo strings, números e tipos mistos. Por exemplo, `[1, 2]` e `[3]` tornam-se `[[1, 2], [3]]`. IDs numéricos grandes mantêm seus dígitos.

Para um arquivo com um valor JSON por linha, use primeiro o [conversor JSON e JSONL](/pt/tools/json-jsonl-converter/). Para examinar alterações entre duas versões, use a [ferramenta de comparação JSON](/pt/tools/json-diff-path/).
