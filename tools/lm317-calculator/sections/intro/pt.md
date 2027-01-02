## Quais resistores definem a tensão de saída do LM317?

O LM317 mantém cerca de 1,25 V entre OUT e ADJ. Ligue R1 entre OUT e ADJ e R2 entre ADJ e o terra. A corrente em R1 é de `1.25 / R1` amperes. O pino de ajuste acrescenta uma pequena corrente à que passa por R2. Quanto maior for R2, mais perceptível será a tensão adicional gerada por essa corrente.

- Para conferir um par de resistores, use `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)`.
- Para escolher R2 de acordo com a tensão desejada, use `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)`.

Nas fórmulas, use ohms e amperes. A calculadora recebe a corrente em microamperes, portanto 50 µA equivalem a 0,00005 A. Para uma saída de 1,25 V, R2 vale zero e ADJ é ligado diretamente ao terra.

## Quanto dá para se aproximar de 5 V?

Com R1 de 240 Ω e uma corrente de ajuste típica de 50 µA, uma saída de 5 V exige cerca de **713,15 Ω**. O valor E24 mais próximo é 680 Ω, que resulta em **4,82567 V**. Em caso de empate, a calculadora escolhe a menor resistência. Para chegar mais perto da tensão desejada, use a [calculadora de combinações de resistores](../resistor-combination-calculator/) e confira aqui o par obtido.

Com R2 de 720 Ω, a fórmula simplificada resulta em 5 V quando você informa 0 µA. Com 50 µA, os mesmos resistores produzem **5,036 V**. Esses valores são nominais. A tensão de referência, a corrente de ajuste e as tolerâncias dos resistores afetam a tensão medida.

## Por que a tensão medida pode ser diferente?

A [ficha técnica do LM317 da TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) indica que a corrente mínima de carga pode chegar a 10 mA com uma diferença de 40 V entre a entrada e a saída. Com R1 de 240 Ω, passam apenas cerca de 5,21 mA por R1. Se a carga adicional for insuficiente, a tensão de saída pode ultrapassar a estimativa.

Para manter a regulação, a tensão de entrada pode precisar ficar até 3 V acima da saída. Verifique os limites do componente para a diferença de tensão entre entrada e saída, a corrente de carga e a potência. A potência dissipada pelo regulador na forma de calor equivale aproximadamente à queda de tensão multiplicada pela corrente de carga. Use a [calculadora de dissipador de calor](../heat-sink-calculator/) para estimar a temperatura de junção.
