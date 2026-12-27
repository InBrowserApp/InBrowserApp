## Sintonizar um circuito LC

Escolha a grandeza a calcular e insira os dois valores conhecidos. Por exemplo, um indutor de 10 µH e um capacitor de 100 pF ressoam a cerca de **5,033 MHz**. Para sintonizar essa bobina em **5 MHz**, selecione capacitância e insira 5 MHz e 10 µH. O valor ideal é cerca de **101,32 pF**. Use a [calculadora de combinação de capacitores](../series-parallel-capacitor-calculator/) para testar os valores disponíveis.

## Como funciona a ressonância LC?

A energia passa entre o campo magnético do indutor e o campo elétrico do capacitor. Na ressonância, os dois [módulos de reatância](../reactance-calculator/) são iguais. Um circuito LC série ideal tem impedância zero na ressonância, enquanto um circuito LC paralelo ideal tem impedância infinita.

- Frequência de ressonância em hertz — `f = 1 / (2π√(LC))`
- Indutância em henrys — `L = 1 / ((2πf)²C)`
- Capacitância em farads — `C = 1 / ((2πf)²L)`

Dobrar apenas um dos valores divide a frequência por √2. Dobrar ambos reduz a frequência à metade.

## Quanto as tolerâncias podem alterar a frequência?

Escolha a tolerância simétrica de cada componente ou defina 0% para manter seu valor fixo. Para 10 µH ±5% e 100 pF ±10%, a frequência mínima é cerca de **4,683 MHz** com ambos os valores no máximo. A máxima é cerca de **5,443 MHz** com ambos no mínimo.

Esses são os limites de pior caso para o modelo ideal. Ao calcular um componente, a faixa usa seu valor calculado sem arredondamento. Capacitância parasita, perdas na bobina e carga podem alterar a resposta medida. Para explorar resistência e largura de banda, use o [diagrama de Bode RLC](../rc-rlc-bode-plot/).
