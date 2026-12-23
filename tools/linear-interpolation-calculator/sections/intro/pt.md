## Como interpolar entre dois pontos

Digite dois pares de números ou cole duas colunas de uma planilha sem cabeçalhos. Coloque X primeiro e Y depois. Digite o valor de X desejado. A calculadora ordena os pontos por X e usa os dois vizinhos que cercam o valor procurado.

Por exemplo, um sensor indica 24 aos 10 segundos e 42 aos 20 segundos. Aos 15 segundos, no meio das leituras, a estimativa é 33. Cada intervalo pode ter uma inclinação diferente.

## Fórmula de interpolação linear

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

A fração `(x − x₁) / (x₂ − x₁)` indica a posição no intervalo. Multiplique-a pela variação em Y e some o Y inicial. Cada X deve ser único. Se X corresponder a uma linha, a calculadora retorna seu Y diretamente.

## Quando usar extrapolação

Fora da tabela, a calculadora prolonga o primeiro ou o último segmento. Trate o resultado como estimativa. Um sensor pode atingir seu limite ou uma tendência pode mudar além do intervalo medido.

Para a taxa de variação entre dois pontos, use a [calculadora de inclinação](/pt/tools/slope-calculator/). Para ajustar uma única linha de tendência a medições com ruído, use a [regressão linear](/pt/tools/linear-regression-calculator/).
