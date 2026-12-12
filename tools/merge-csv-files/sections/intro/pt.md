## Como combinar ficheiros CSV com um único cabeçalho

Escolha dois ou mais ficheiros CSV ou TSV, ou largue-os em conjunto. A primeira linha de cada ficheiro fornece os nomes das colunas. A pré-visualização mostra como os dados ficam alinhados. Use as setas para alterar a ordem dos ficheiros e selecione **Descarregar CSV combinado**. As linhas de cada ficheiro mantêm a ordem original, incluindo duplicados.

## E se as colunas estiverem numa ordem diferente?

Experimente os relatórios mensais. Janeiro contém `Order ID,Item,Units`. Fevereiro contém `Item,Order ID,Region`. O ficheiro combinado tem quatro colunas nesta ordem: `Order ID,Item,Units,Region`. Os números de encomenda de fevereiro ficam em `Order ID`, mesmo que essa coluna tenha mudado de posição. A região de janeiro e as unidades de fevereiro ficam vazias.

As colunas aparecem pela ordem em que são encontradas pela primeira vez. Os espaços à volta de um cabeçalho são ignorados, mas `SKU` e `sku` são colunas distintas. Altere os cabeçalhos vazios ou repetidos no [Editor de CSV](../csv-editor/) antes de combinar. Para identificar o relatório de origem de uma linha, selecione **Incluir o nome do ficheiro de origem em cada linha**. É adicionada uma coluna chamada `source_file`, com um sufixo numérico se esse nome já estiver em uso.

## Acrescentar linhas ou fazer corresponder registos por ID?

Acrescente linhas quando cada ficheiro contiver outro conjunto do mesmo tipo de registos, como encomendas de meses diferentes. Se tiver encomendas num ficheiro e dados de clientes noutro, use [Unir ficheiros CSV por coluna](../join-csv-files/) para os associar pelo ID do cliente. Para dividir o ficheiro combinado em partes menores para importação, use o [Divisor de CSV](../csv-splitter/).

## Que formatos CSV são suportados?

Use UTF-8 ou UTF-16 com marca de ordem de bytes. A ferramenta deteta separadores comuns, incluindo vírgulas, pontos e vírgulas, tabulações e barras verticais. Se as vírgulas decimais confundirem a deteção, coloque `sep=;` numa linha separada acima do cabeçalho para impor o ponto e vírgula como separador. Mantém as quebras de linha entre aspas dentro de uma célula e ignora linhas vazias. O ficheiro descarregado é separado por vírgulas e usa UTF-8 com marca de ordem de bytes. Valores como `00123` mantêm os zeros no CSV. Importe essa coluna como texto para manter os zeros visíveis numa folha de cálculo.

A combinação é feita no navegador. Os valores das células são preservados, incluindo texto que uma folha de cálculo possa executar como fórmula. Reveja ficheiros de fontes desconhecidas antes de abrir o resultado numa folha de cálculo.
