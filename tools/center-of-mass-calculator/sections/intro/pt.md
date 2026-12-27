## Inserir uma lista de massas pontuais

Cole as colunas de uma planilha sem o cabeçalho. Comece cada linha com uma massa positiva. Use `m x` para uma reta, `m x y` para um plano ou `m x y z` para o espaço. O número de colunas determina a dimensão. Coordenadas negativas são válidas. Não inclua símbolos de unidades nem separadores de milhares.

Meça todas as posições a partir da mesma origem. Por exemplo, se as massas estiverem em quilogramas e as posições em centímetros, a massa total estará em quilogramas e as coordenadas do centro em centímetros. Para incluir uma peça extensa, use seu próprio centro de massa como posição.

## Fórmula do centro de massa e exemplo

Cada coordenada é uma [média ponderada](../weighted-average-calculator/) que usa a massa como peso. Para a coordenada x, `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Repita o cálculo para y e z quando presentes.

Coloque 2 kg em (0, 0), 1 kg em (6, 0) e 3 kg em (0, 4). A massa total é 6 kg. A coordenada x é `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. A coordenada y é `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. O centro está em **(1, 2)**, embora não haja massa nesse ponto.

## O centro de gravidade é o mesmo?

Em um campo gravitacional uniforme, o centro de gravidade coincide com o centro de massa. Para duas massas iguais, ele fica no [ponto médio](../distance-and-midpoint-calculator/). Para massas diferentes, fica mais perto da maior.

Para encontrar o ponto de equilíbrio ao longo de uma viga, insira cada carga e sua posição com sinal ao longo da viga. Inclua a própria viga se sua massa for relevante. A [calculadora de torque](../torque-calculator/) pode ajudar a verificar o efeito de rotação de uma força em torno de um ponto de apoio.
