## Como dividir um arquivo CSV por tamanho ou número de linhas

Escolha **Tamanho do arquivo** quando um formulário de envio limitar o tamanho de cada CSV. Escolha **Número de linhas** quando o importador limitar a quantidade de registros. Selecione **Dividir CSV**, baixe o ZIP e extraia os arquivos numerados antes de importá-los na ordem.

## Como dividir um CSV em arquivos de até 5 MB

Defina **Tamanho máximo por CSV** como `5` e selecione **MB**. Cada arquivo extraído pode conter até 5.000.000 de bytes. Para um limite de 500 KB, selecione **KB** e informe `500`. Um KB equivale a 1.000 bytes. O limite se aplica a cada CSV antes da compactação, portanto o próprio ZIP pode ser maior ou menor.

Cada parte inclui o cabeçalho. A ferramenta conta os bytes efetivamente codificados, incluindo aspas, fins de linha, marca de ordem de bytes e diretiva de separador, quando presentes. Quando o próximo registro ultrapassaria o limite, ela inicia um novo arquivo. Uma observação longa pode fazer uma parte conter menos linhas que outra. Se um registro e seu cabeçalho não couberem em uma parte vazia, a mensagem identifica a linha de dados e os bytes necessários. Aumente o limite ou edite essa linha antes de tentar novamente.

## Exemplo com 2.500 linhas de dados

Defina o limite como 1.000 para dividir `orders.csv` em `orders-part-1.csv`, `orders-part-2.csv` e `orders-part-3.csv`. As partes contêm 1.000, 1.000 e 500 linhas de dados. Todas incluem o cabeçalho original, assim você pode importar cada arquivo separadamente. Se o sistema de importação contar o cabeçalho no limite, subtraia uma linha antes de dividir.

## Cabeçalhos, células com várias linhas e formatos de arquivo

O primeiro registro é tratado como cabeçalho. Linhas em branco e quebras de linha dentro de campos entre aspas são interpretadas conforme o formato CSV. Um endereço de entrega ou uma observação com várias linhas em uma célula entre aspas permanece na mesma linha de dados. Valores como `00123` mantêm o texto original, mesmo que uma planilha depois os exiba como números.

A ferramenta mantém o separador e a codificação de origem nos arquivos UTF-8 e nos arquivos UTF-16 com marca de ordem de bytes (BOM). O CSV e o ZIP são processados no navegador. Use o [Editor de CSV](../csv-editor/) para conferir os títulos das colunas ou editar um registro longo. Para juntar as partes novamente, use [Combinar arquivos CSV](../merge-csv-files/) e mantenha os arquivos em ordem numérica.
