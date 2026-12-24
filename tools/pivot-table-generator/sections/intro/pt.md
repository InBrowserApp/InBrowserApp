## Como criar uma tabela dinâmica a partir de CSV

Cole células do Excel ou Google Sheets, incluindo a linha de cabeçalho, ou abra um arquivo CSV ou TSV UTF-8. Dê um nome distinto a cada coluna. Se as colunas parecerem incorretas, selecione o separador explicitamente. Para usar uma pasta de trabalho, [exporte primeiro uma planilha como CSV](/pt/tools/spreadsheet-data-export/).

Para um relatório de vendas, escolha **Região** para linhas e **Item** para colunas. Selecione **Soma** e use **Quantidade** como valor. Se a região Norte tiver dois pedidos de chá de 2 e 5 unidades e um de café de 3, sua linha mostra 7 para chá, 3 para café e 10 no total. Escolha **Contar linhas** para contar os três pedidos. Deixe as colunas sem definir para um resultado por região.

## Como funcionam totais e células vazias

Cada total usa os registros originais. Por exemplo, um grupo com valores 2 e 4 e outro com apenas 12 têm média geral **6**, calculada como `(2 + 4 + 12) / 3`. A média das duas médias de grupo daria incorretamente 7,5.

A contagem de linhas inclui registros com valores vazios. Soma, média, mínimo e máximo ignoram valores vazios. Um resultado vazio significa que nenhum registro contribuiu. Zero é um resultado calculado. Rótulos de grupo vazios formam seu próprio grupo. Maiúsculas e minúsculas são diferenciadas e os grupos aparecem na ordem em que surgem.

## Copiar ou baixar o resumo

Escolha o ponto ou a vírgula decimal usado pelos números. Remova antes separadores de milhar, símbolos monetários e unidades. Médias são arredondadas para 12 algarismos significativos. Copie a tabela como texto separado por tabulações para uma planilha ou baixe um CSV UTF-8. A exportação contém valores sem fórmulas. Rótulos que possam iniciar fórmulas recebem um apóstrofo no início.

Seus dados permanecem neste navegador. O limite de entrada é 256 KiB, 100 colunas e 50.000 células. Se houver grupos demais, experimente um campo menos detalhado ou filtre os dados no [editor de CSV](/pt/tools/csv-editor/).
