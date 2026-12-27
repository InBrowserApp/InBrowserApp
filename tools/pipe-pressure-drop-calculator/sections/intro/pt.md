## Quanta pressão um tubo perde?

Informe uma vazão volumétrica conhecida, o diâmetro interno real e o comprimento reto. Use rugosidade absoluta em unidades de comprimento. O tamanho nominal pode diferir do diâmetro interno, e corrosão ou depósitos podem tornar um tubo antigo mais rugoso. Para parede hidraulicamente lisa, informe rugosidade zero.

Por exemplo, 60 L/min de água a 20 °C por 10 m de tubo com diâmetro interno de 25 mm e rugosidade de 0,0015 mm geram velocidade média de cerca de 2,04 m/s. A queda de pressão é **17,43 kPa**, equivalente a **1,78 m** de água. Dobrar o comprimento dobra a perda com a mesma vazão.

## Equação de Darcy–Weisbach

Divida a vazão pela área da seção para obter a velocidade v. A queda de pressão em pascals é `Δp = f × (L/D) × ρv²/2`, com comprimento L e diâmetro D em metros, densidade ρ em kg/m³ e velocidade em m/s. Divida por ρ e por 9,80665 m/s² para obter a perda de carga em metros do líquido escoado.

O [número de Reynolds](/pt/tools/reynolds-number-calculator/) é `Re = ρvD/μ`. Converta a viscosidade dinâmica μ de mPa·s para Pa·s dividindo por 1.000. O exemplo usa 998,2 kg/m³ e 1,002 mPa·s. Para outros líquidos ou temperaturas, altere ambas as propriedades.

- Abaixo de 2.300 o fator de atrito de Darcy é `64/Re`.
- De 2.300 a 4.000 inclusive, perturbações podem mudar o regime, então a calculadora não fornece a perda estimada.
- Acima de 4.000 a calculadora resolve a equação de Colebrook usando Re e a razão entre rugosidade e diâmetro. O fator de Darcy é quatro vezes o de Fanning.

## Inclui curvas ou mudanças de altura?

A estimativa cobre escoamento permanente e plenamente desenvolvido de líquido newtoniano em tubo circular cheio de diâmetro constante. A rugosidade relativa é limitada a 5%. Acrescente separadamente as perdas de válvulas e conexões. Considere a elevação com a [calculadora de pressão hidrostática](/pt/tools/hydrostatic-pressure-calculator/). Se souber a velocidade em vez da vazão, use a [calculadora de vazão em tubulações](/pt/tools/pipe-flow-rate-calculator/).
