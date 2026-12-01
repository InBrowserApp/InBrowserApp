## Como ajustar uma reta a pares de dados

Cole duas colunas de uma planilha em **Dados X e Y**, com X primeiro e Y depois. Use um par por linha. Separe os valores com uma tabulação, um espaço ou um ponto e vírgula. Omita os cabeçalhos das colunas. X é a variável preditora e Y é a variável resposta.

O exemplo usa os pares `(1, 3)`, `(2, 5)`, `(3, 7)` e `(4, 8)`. A reta de mínimos quadrados é `ŷ = 1,7x + 1,5`. A inclinação de `1,7` indica que o valor ajustado de Y aumenta 1,7 unidade por unidade de X. O intercepto em Y de `1,5` é o valor ajustado quando `X = 0`.

## Como interpretar o ajuste e o gráfico de dispersão

O método dos mínimos quadrados ordinários escolhe a reta que minimiza a soma dos quadrados dos resíduos verticais. Um resíduo é o valor observado de Y menos o valor ajustado. O gráfico de dispersão mostra as observações e a reta ajustada no intervalo observado de X. Compare os dois para ver quanto os pontos se aproximam da reta.

R² é a proporção da variação observada de Y explicada pela reta ajustada com intercepto. No exemplo, R² é de aproximadamente `0,98`. Se todos os valores de Y forem iguais, a reta ajustada é horizontal e R² é indefinido. Se todos os valores de X forem iguais, não existe uma única reta de regressão dessa forma.

## Como prever um valor de Y

Digite um **Valor de X** para avaliar a reta ajustada. Com `X = 4`, o valor previsto de Y no exemplo é `8,3`. O valor observado é `8`, de modo que o resíduo é `−0,3`. Uma previsão fora do intervalo observado de X é uma extrapolação e pode ser menos confiável.
