## Quanta potência meus fones precisam?

Encontre a sensibilidade e a impedância nominal dos seus fones com fio. Escolha a unidade da ficha técnica. **dB/mW** indica o nível de pressão sonora (SPL) a 1 miliwatt. **dB/V**, a 1 volt RMS. A seleção determina como interpretar o valor informado e o resultado mostra o equivalente na outra unidade. Se a ficha informar apenas dB, confirme com o fabricante se a medição foi feita a 1 mW ou a 1 V.

Informe o nível desejado e uma margem para picos breves. Por exemplo, 80 dB SPL com 20 dB de margem exigem uma saída capaz de 100 dB SPL. Este é um exemplo de dimensionamento. A exposição prolongada a níveis altos pode prejudicar a audição.

## Da sensibilidade a miliwatts e volts

Para fones de 100 dB/mW e 32 Ω, atingir 100 dB SPL exige **1 mW por canal**, cerca de 0,179 V RMS e 5,59 mA RMS. A sensibilidade equivalente é 114,95 dB/V. Na mesma impedância, fones de 100 dB/V precisam de 1 V RMS ou 31,25 mW para o mesmo nível.

Seja R a impedância em ohms e L o SPL desejado mais a margem. Para sensibilidade S em dB/mW, calcule a potência P em miliwatts. Para dB/V, subtraia primeiro `10 × log₁₀(1000 / R)` para obter S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Comparando um DAC ou amplificador de fones

Compare o resultado com a potência por canal do amplificador na mesma impedância. Um valor a 32 Ω não revela sozinho a tensão disponível a 300 Ω. Tensão e corrente são valores RMS para o nível escolhido. Picos instantâneos podem ser maiores.

A estimativa trata os fones como carga resistiva. Impedância e sensibilidade podem variar conforme frequência, ajuste e medição. O resultado não mede a exposição real nem prevê a posição do volume. Use a [calculadora da lei de Ohm](/pt/tools/ohms-law-calculator/) para valores elétricos ou a [calculadora de decibéis](/pt/tools/decibel-calculator/) para combinar níveis independentes.
