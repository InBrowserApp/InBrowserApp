## Como calcular um divisor de tensão

Escolha a incógnita. Informe a tensão de entrada e os dois resistores, ou a tensão de saída desejada e um resistor. R1 liga a alimentação à saída e R2 liga a saída ao terra. Escolha Ω, kΩ ou MΩ. Sem carga, a mesma corrente passa pelos dois resistores e a saída é a tensão em R2.

`Vout = Vin × R2 / (R1 + R2)`

Com 5 V e dois resistores de 10 kΩ, o resultado é **2,5 V**. Para obter 2 V de 5 V com R1 = 15 kΩ, selecione R2: são necessários **10 kΩ**.

## Por que a tensão cai com carga

Uma carga resistiva RL entre a saída e o terra fica em paralelo com R2. Substitua R2 por `R2 × RL / (R2 + RL)`. Com os dois resistores de 10 kΩ, uma carga de 10 kΩ reduz o ramo inferior a 5 kΩ. A saída cai para cerca de **1,667 V** e a corrente de entrada é de cerca de 0,333 mA. Para calcular R2, a resistência necessária no ramo inferior é `R1 × Vout / (Vin − Vout)`. Ela deve ser menor que RL; caso contrário nenhum valor positivo finito de R2 atinge o objetivo.

## Escolher resistores na prática

O modelo supõe uma fonte CC ideal e resistências fixas. Use divisores para sinais ou referências; uma corrente variável pode alterar bastante a tensão. Verifique tolerâncias e limites de entrada. Use a [lei de Ohm](/tools/ohms-law-calculator/) para a potência dissipada ou o [DC Circuit Lab](/tools/dc-circuit-lab/) para as quedas de tensão.
