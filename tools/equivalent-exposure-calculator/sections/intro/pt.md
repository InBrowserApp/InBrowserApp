## Como mudar a velocidade do obturador sem escurecer a foto

Comece com uma foto que tenha boa aparência. Em f/8, 1/125 s e ISO 100, um corredor pode sair borrado. Escolha ISO como valor a calcular, mantenha f/8 e ajuste a nova velocidade para 1/500 s. A exposição mais curta deixa entrar um quarto da luz. Aumentar o ISO para 400 restaura um brilho semelhante, mas pode tornar o ruído mais visível.

Outra opção é manter ISO 100 e abrir a lente para f/4. Isso deixa entrar quatro vezes mais luz por segundo e reduz a profundidade de campo. Experimente o [simulador de profundidade de campo](../depth-of-field-simulator/) para ver quanto da cena permanece nítido.

## Como a exposição equivalente é calculada

Para uma cena estável, a calculadora mantém `t × ISO / N²` constante. Aqui `t` é o tempo de obturação em segundos e `N` é o número f. O ISO altera como a câmera reproduz a luz capturada. Ele não aumenta a luz que chega ao sensor.

O valor de exposição de referência normalizado para ISO 100 é `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Uma mudança de um ponto dobra ou reduz pela metade o brilho.

## Por que o ajuste mais próximo é diferente?

Os seletores da câmera usam valores arredondados como f/5,6. A calculadora usa os números exibidos e seleciona o ajuste comum mais próximo comparando os pontos de exposição. Uma diferença positiva indica uma foto mais clara e uma negativa, mais escura. Sua câmera e lente podem oferecer uma faixa menor.

Mantenha a iluminação e os filtros inalterados. Para uma longa exposição com um novo filtro de densidade neutra, use a [calculadora de filtro ND](../nd-filter-calculator/).
