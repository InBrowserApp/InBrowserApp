## Como dividir um arquivo CSV por linhas

Use esta ferramenta quando o sistema de importação tiver um limite de linhas por arquivo. Escolha ou solte um CSV, informe o limite em **Linhas de dados por arquivo** e selecione **Dividir CSV**. Baixe e extraia o ZIP antes de importar os arquivos CSV numerados na ordem.

## Exemplo com 2.500 linhas de dados

Defina o limite como 1.000 para dividir `orders.csv` em `orders-part-1.csv`, `orders-part-2.csv` e `orders-part-3.csv`. As partes contêm 1.000, 1.000 e 500 linhas de dados. Todas incluem o cabeçalho original, assim você pode importar cada arquivo separadamente. Se o sistema de importação contar o cabeçalho no limite, subtraia uma linha antes de dividir.

## Cabeçalhos, células com várias linhas e formatos de arquivo

O primeiro registro é tratado como cabeçalho. Linhas em branco e quebras de linha dentro de campos entre aspas são interpretadas conforme o formato CSV. Um endereço de entrega ou uma observação com várias linhas em uma célula entre aspas permanece na mesma linha de dados. Valores como `00123` mantêm o texto original, mesmo que uma planilha depois os exiba como números.

A ferramenta mantém o separador e a codificação de origem nos arquivos UTF-8 e nos arquivos UTF-16 com marca de ordem de bytes (BOM). O CSV e o ZIP são processados no navegador. Use o [Editor de CSV](../csv-editor/) para conferir os títulos das colunas ou inspecionar um arquivo antes da divisão. Para unir tabelas com base nos valores de uma coluna, use [Combinar arquivos CSV por coluna](../join-csv-files/).
