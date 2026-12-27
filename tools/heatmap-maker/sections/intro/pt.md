## Como criar um mapa de calor a partir de uma planilha?

Copie um intervalo retangular de células e cole no campo de dados da tabela. Inclua a primeira linha e a primeira coluna se elas contiverem nomes. Se houver apenas números, desmarque as duas opções de cabeçalho. Cada célula mantém o valor e a posição originais. Para resumir registros individuais em uma tabela antes de criar o mapa, use o [gerador de tabela dinâmica](../pivot-table-generator/).

Mantenha os separadores dos dois lados de cada célula vazia. Na linha `A;12;;0`, a loja A tem um valor de 12, um dado ausente e um zero registrado. As células vazias recebem uma barra diagonal e ficam fora do cálculo da escala de cores. O zero entra no cálculo.

## Qual escala de cores devo usar?

Escolha “Tabela inteira” para comparar medidas na mesma unidade. O menor valor fica em um tom claro e o maior em um tom escuro. Em uma escala de 10 a 50, o valor 30 fica no meio.

Escolha “Por linha” para identificar os dias com os maiores e menores valores de cada loja. Com “Por coluna”, compare as lojas no mesmo dia. Se uma linha vai de 10 a 50 e outra de 20 a 100, os valores 30 e 60 recebem a mesma cor central. Essa cor também se aplica a linhas ou colunas em que todos os valores são iguais.

## Como mostrar ganhos e perdas?

Para diferenças com sinal, centralize a escala no zero. Os valores negativos aparecem em laranja e os positivos em azul. Os extremos ficam à mesma distância do zero. Se o mínimo for −8 e o máximo for 12, a legenda vai de −12 a 12.

Mostre os números para fazer comparações exatas ou oculte-os para identificar padrões. A tabela abaixo do mapa mantém os números originais. Baixe um PNG para uma apresentação ou um SVG para editar o mapa.
