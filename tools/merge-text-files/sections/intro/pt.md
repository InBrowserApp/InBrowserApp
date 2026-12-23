## Como unir arquivos de texto em ordem

Escolha dois ou mais arquivos ou solte-os juntos. Adicione outros se necessário e mova cada arquivo para cima ou para baixo. Ordene por nome para colocar `part2.txt` antes de `part10.txt`. Confira a prévia e baixe um único arquivo UTF-8. Os originais permanecem intactos.

## Qual separador devo usar?

- **Quebra de linha** inicia o próximo arquivo em uma nova linha. Se o texto anterior já terminar com uma quebra, nenhuma outra é adicionada. É útil para registros diários ou listas.
- **Linha em branco** deixa pelo menos uma linha vazia entre seções. Use para notas ou capítulos Markdown.
- **Sem separador** junta o texto diretamente. Por exemplo, arquivos contendo `sun` e `rise` viram `sunrise`.

Ative os títulos com nomes de arquivos para identificar a origem de cada seção. As quebras de linha existentes são mantidas. Novas quebras usam LF. Com títulos ativados, cada um começa em sua própria linha mesmo sem separador.

## Codificação de texto e limites

Adicione até 100 arquivos totalizando 20 MiB. Use UTF-8 ou UTF-16 com marca de ordem de bytes (BOM). A ferramenta remove o BOM inicial de cada arquivo e grava UTF-8 sem BOM. Para codificações antigas, use primeiro o [conversor de codificação de texto](/pt/tools/text-encoding-converter/).

Esta ferramenta combina texto simples. Para manter apenas um cabeçalho ao juntar tabelas, use [unir arquivos CSV](/pt/tools/merge-csv-files/). Para reconstruir partes binárias numeradas, use o [divisor e unidor de arquivos](/pt/tools/file-splitter-joiner/).
