## Transforme uma lista em planilha

Abra um arquivo M3U ou M3U8 em UTF-8 para conferir as dez primeiras entradas. Baixe o CSV para ordenar faixas por duração, verificar caminhos duplicados ou comparar grupos de canais no Excel ou LibreOffice. Cada linha não vazia que não começa com `#` fornece um local. A ordem e as repetições são mantidas.

Por exemplo, se `#EXTINF:183,Evening walk` for seguido de `Music/walk.flac`, a linha contém o título Evening walk, esse caminho relativo e duração de 183 segundos. Um caminho sem metadados deixa título e duração vazios. Use o [conversor de caminhos M3U](/pt/tools/m3u-path-converter/) para atualizar pastas após mover arquivos.

## Quais campos IPTV são incluídos?

O CSV usa sete colunas. `title`, `location`, `group` e `duration_seconds` são seguidos por `tvg-id`, `tvg-name` e `tvg-logo`. Títulos podem conter vírgulas. Uma duração negativa como `-1` indica duração desconhecida e deixa o campo vazio. URLs de logotipos são exportadas como texto.

O conversor lê `group-title` em uma entrada e aceita `#EXTGRP` para uma sequência de canais. Uma diretiva de grupo vazia ou um título explícito encerra o agrupamento anterior. Opções do reprodutor e outros comentários são omitidos. Um manifesto HLS com diretivas `#EXT-X-` descreve uma transmissão e não pode ser convertido aqui. Um canal em uma lista comum ainda pode apontar para uma URL HLS.

## Abra o CSV no Excel

Importe o CSV como UTF-8 com vírgula como delimitador. Defina as colunas de ID e local como texto para manter zeros iniciais e evitar conversões automáticas. Células semelhantes a fórmulas são protegidas com apóstrofo. Confira caminhos privados e tokens de acesso antes de compartilhar. Os arquivos permanecem no navegador e endereços de mídia não são acessados.

Use o [editor CSV](/pt/tools/csv-editor/) para remover colunas sensíveis ou o [conversor de CSV para XLSX](/pt/tools/csv-to-xlsx-converter/) para criar uma pasta de trabalho.
