## Como transpor um arquivo CSV ou uma planilha

Abra um arquivo CSV ou TSV. Você também pode colar células copiadas do Excel ou do Planilhas Google. Selecione **Transpor tabela**. A primeira linha vira a primeira coluna. Uma lista em uma única coluna passa a ocupar uma só linha. Os valores mantêm a ordem e o arquivo original fica no seu dispositivo.

Este relatório de vendas tem três linhas e quatro colunas.

```csv
Produto,Jan,Fev,Mar
Chá,18,21,16
Café,24,19,25
```

Depois da transposição, cada mês ocupa uma linha. A tabela resultante tem quatro linhas e três colunas.

```csv
Produto,Chá,Café
Jan,18,24
Fev,21,19
Mar,16,25
```

## O que acontece com os cabeçalhos, as aspas e as células ausentes?

Cada linha vira uma coluna com todas as suas células, inclusive os cabeçalhos e os valores repetidos. Nos campos entre aspas, a ferramenta preserva os separadores, as aspas duplas escapadas e as quebras de linha. Ela acrescenta células vazias à direita das linhas mais curtas até que todas tenham o mesmo tamanho da linha mais longa. A tabela transposta pode ter até um milhão de células, incluindo as células vazias acrescentadas.

Se a prévia mostrar um número incorreto de colunas, escolha o separador manualmente. As opções são vírgula, tabulação, ponto e vírgula e barra vertical. Para um intervalo de células copiado de uma planilha, escolha **Tabulação**. Os arquivos podem estar em UTF-8 ou em UTF-16 com marca de ordem de bytes (BOM). Para filtrar linhas ou mudar a ordem de algumas colunas antes da transposição, abra o [Editor de CSV](/pt/tools/csv-editor/).

## Copiar a tabela ou baixar um arquivo

**Copiar tabela** separa as células com tabulações para você colar os dados em uma planilha. Ao copiar, a ferramenta acrescenta um apóstrofo antes de identificadores como `00123` e de valores que começam com `=`, `+`, `-` ou `@` para que a planilha os trate como texto.

Baixe o arquivo delimitado para manter os valores originais dos campos, inclusive os zeros à esquerda, sem acrescentar esses apóstrofos. Ao abrir o arquivo, a planilha pode interpretar alguns valores como datas, números ou fórmulas. Se os dados vierem de uma fonte não confiável, importe-os como texto. Para criar uma pasta de trabalho do Excel, abra o arquivo baixado no [Conversor de CSV / TSV para XLSX](/pt/tools/csv-to-xlsx-converter/).
