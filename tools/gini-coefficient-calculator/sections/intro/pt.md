## Como calcular o coeficiente de Gini a partir de uma lista?

Digite cada observação não negativa uma vez, incluindo os zeros. Se a planilha já conta as repetições, escolha “Valores e frequências”. A linha `10;2` representa duas observações de valor 10 cada. Uma frequência de 0 não acrescenta observações. Na primeira coluna, use o valor individual, não a soma do grupo.

Os cinco valores 0, 10, 10, 20 e 60 somam 100. Na escala de 0 a 1, o **coeficiente de Gini é 0,52**. Na escala de 0 a 100, o índice de Gini é 52. Multiplicar todos os valores pelo mesmo fator positivo mantém os dois resultados.

## Como interpretar a curva de Lorenz e a participação por decil?

O eixo horizontal mostra a proporção acumulada das observações em ordem crescente de valor. O eixo vertical indica a parcela do total que elas representam. No exemplo, os 40% inferiores respondem por 10% do total e os 20% superiores concentram 60%. Quanto mais a curva se afasta da diagonal para baixo, maior é a concentração.

Os decis delimitam dez grupos com a mesma quantidade de observações. Com cinco observações, a marca de 50% divide a terceira ao meio. A metade inferior representa **15%** do total, incluindo metade do terceiro valor. O CSV começa na origem e contém as coordenadas da curva para cada valor distinto.

## Por que o coeficiente de Gini fica abaixo de 1 quando uma pessoa tem tudo?

A calculadora usa a fórmula populacional. Ela subtrai de 1 o dobro da área sob a curva de Lorenz. Para n observações de mesmo peso, o máximo é `(n − 1) / n`. Com cinco observações, quatro zeros e um valor positivo resultam em 0,8. Não há correção para amostras pequenas.

Valores positivos iguais resultam em 0. Se todos os valores forem zero, as parcelas ficam indefinidas. O cálculo não aceita valores negativos. Somar uma constante a todos os valores para eliminar os negativos altera o resultado. Ao comparar rendimentos, mantenha o mesmo período, a mesma população e a mesma definição de rendimento.
