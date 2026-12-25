## Como escolher um resistor para LED

Insira a tensão de alimentação CC, a tensão direta de um LED na corrente pretendida, essa corrente em miliampères e o número de LEDs idênticos em série. Consulte a ficha técnica do LED. A tensão direta varia com o componente, a corrente e a temperatura, mesmo entre LEDs da mesma cor.

Para alimentação de **5 V**, um LED de **2 V** e corrente desejada de **12 mA**, o resistor provoca uma queda de 3 V. A resistência calculada é 250 Ω. O primeiro valor E24 igual ou superior é **270 Ω**. Nas tensões indicadas, a corrente é cerca de 11,11 mA e o resistor dissipa 33,33 mW.

## Fórmula do resistor em série e valores E24

Subtraia a tensão combinada dos LEDs da tensão de alimentação. Divida a tensão restante pela corrente desejada em ampères usando a [lei de Ohm](/pt/tools/ohms-law-calculator/). Com corrente em miliampères, a fórmula em ohms é `R = 1000 × (Vs − N × Vf) / I`. Se a alimentação não cobrir as quedas dos LEDs e deixar tensão para o resistor, reduza o número de LEDs em série.

E24 é uma série de 24 valores preferenciais de resistência por década. Arredondar para cima mantém a corrente estimada igual ou abaixo da desejada em condições nominais. Use a [calculadora de código de cores de resistores](/pt/tools/resistor-color-code-calculator/) para conferir as faixas.

## Qual potência nominal é necessária?

A potência do resistor em watts é `P = V² / R`, em que V é a tensão no resistor. Confira a tensão máxima de alimentação, a tensão direta mínima do LED e a resistência mínima incluindo a tolerância. Considere o calor e a curva de redução do fabricante. Não use a corrente máxima absoluta do LED como meta.

Use um resistor separado para cada ramo em paralelo. Esta calculadora cobre circuitos indicadores CC de baixa tensão. LEDs de alta potência geralmente precisam de um driver de corrente constante.
