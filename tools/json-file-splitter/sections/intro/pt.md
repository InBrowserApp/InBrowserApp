## Divida um arquivo JSON em arquivos menores

Escolha **Número de registros** para importações em lote ou **Tamanho do arquivo** para limites de envio. Selecione o arquivo, defina o limite e baixe o ZIP. Extraia-o e importe as partes numeradas em ordem. O processamento permanece no navegador. Cada parte é válida por si só.

Um arquivo JSON deve conter um array no nível superior. Com dois registros por arquivo, `[1, 2, 3]` torna-se `[1,2]` e `[3]`. Para 2.500 registros e limite de 1.000, os três arquivos contêm **1.000**, **1.000** e **500** registros. Arrays e objetos aninhados permanecem com o registro principal. IDs grandes como `9007199254740993` preservam todos os dígitos.

## Arrays JSON e JSON Lines

Use a extensão `.json` para um array. Para `.jsonl` ou `.ndjson`, coloque um valor JSON completo em cada linha. Linhas vazias são ignoradas. Cada saída mantém o formato de entrada. Para mudar de formato antes, use o [conversor JSON e JSONL](/pt/tools/json-jsonl-converter/).

## Como funciona o limite de tamanho

Um KB equivale a 1.000 bytes e um MB a 1.000.000 bytes. O limite inclui colchetes e vírgulas do array ou a quebra de linha após cada registro JSON Lines. Ele se aplica a cada arquivo extraído. Um caractere pode ocupar vários bytes UTF-8. Se um registro não couber, aumente o limite.

Use um arquivo UTF-8 de até **100 MiB**. Um ZIP pode conter até **2.000 arquivos**. Se precisar de mais partes, aumente o número de registros ou o tamanho por arquivo. Para recombinar arrays, use [Combinar arquivos JSON](/pt/tools/merge-json-files/) dentro dos limites de arquivos e tamanho dessa ferramenta.
