## Como calcular o desvio padrão e os percentis

Cole uma lista de observações em **Conjunto de dados**. Ao copiar uma coluna de uma planilha, use um valor por linha para preservar os separadores de milhar. Se os números não tiverem separadores de milhar, separe-os com espaços ou pontos e vírgulas. Mantenha o sinal de menos nos valores negativos. Escolha **Amostra** ou **População** e digite um percentil entre 0 e 100.

Por exemplo, digite os cinco valores `2`, `4`, `6`, `8` e `10`. A média e a mediana são iguais a `6`. A variância amostral é `10` e o desvio padrão amostral é de aproximadamente `3,1623`. Com **População** selecionada, a variância é `8` e o desvio padrão é de aproximadamente `2,8284`. O percentil 90 é `9,2` nos dois casos.

## Desvio padrão amostral e populacional

O desvio padrão mede a dispersão em torno da média nas mesmas unidades dos dados originais. A variância é o quadrado do desvio padrão. Para obter a variância populacional, divida a soma dos quadrados dos desvios em relação à média pelo número de valores, `n`. Para estimar a variância populacional a partir de uma amostra, divida por `n − 1`. O desvio padrão é a raiz quadrada da variância. Com uma única observação, o desvio padrão populacional é zero. No caso amostral, são necessárias pelo menos duas observações.

## Como o percentil é calculado

A calculadora ordena os valores e encontra a posição `(n − 1) × p/100`, contando a partir de zero, em que `p` é o percentil desejado. Se a posição cair entre dois valores, usa interpolação linear. No exemplo, o percentil 90 está na posição `3,6`, a 60% do caminho de `8` a `10`. Isso resulta em `9,2`. O mínimo, a mediana e o máximo correspondem aos percentis 0, 50 e 100. Outros métodos podem dar resultados diferentes, principalmente com poucos dados.
