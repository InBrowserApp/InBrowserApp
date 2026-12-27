## Quanta água um canal pode transportar?

Escolha **Calcular vazão** para estimar a vazão com uma profundidade conhecida. Escolha **Calcular profundidade** para estimar a profundidade normal correspondente à vazão desejada. Meça a profundidade verticalmente do fundo até a superfície da água. Ao trocar as unidades, as dimensões e a vazão são convertidas.

- Para uma canaleta retangular, informe a largura interna e defina o talude lateral como 0.
- Para uma vala trapezoidal com lados que avançam 2 m na horizontal para cada 1 m de altura, informe 2. Use a largura do fundo plano, sem incluir os taludes.
- Para um canal simétrico em V, defina a largura do fundo como 0 e informe um talude lateral positivo.

Informe a declividade longitudinal do fundo em porcentagem. Uma queda de 1 m em 1.000 m equivale a 0,1%. Use a [calculadora de declividade](../slope-calculator/) se souber o desnível e a distância horizontal. Escolha o n de Manning conforme o revestimento real e seu estado. Vegetação e detritos aumentam a resistência, então um n maior resulta em menor vazão na mesma profundidade.

## Exemplo de canaleta retangular

Com largura de fundo de 2 m, profundidade de 1 m e paredes verticais, a área molhada é de 2 m². O fundo e as duas paredes molhadas formam um perímetro molhado de 4 m. A superfície livre fica de fora. O raio hidráulico é, portanto, 0,5 m. Com declividade de fundo de 0,1% e n igual a 0,015, a velocidade média é de cerca de 1,328 m/s e a vazão é de 2,656 m³/s.

## Equação de Manning e profundidade normal

Para largura de fundo b, profundidade y e talude lateral z, a área é `A = y(b + zy)` e o perímetro molhado é `P = b + 2y√(1 + z²)`. O raio hidráulico é `R = A/P`. Com a declividade S expressa em decimal, as equações métricas são `V = R^(2/3) × √S / n` e `Q = AV`. As medidas em pés são convertidas para metros no cálculo. A calculadora ajusta y até que a vazão calculada corresponda à desejada.

A estimativa considera que a declividade da linha de energia é igual à do fundo. Remanso, curvas e mudanças de seção podem alterar o nível da água. Considere a borda livre separadamente ao comparar a profundidade com a altura das margens. Para uma tubulação cheia com velocidade conhecida, use a [calculadora de vazão em tubulações](../pipe-flow-rate-calculator/).
