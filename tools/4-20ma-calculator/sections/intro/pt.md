## Como converter 4–20 mA em valor de processo?

Informe os valores configurados em 4 mA e 20 mA em um transmissor linear. Selecione a grandeza conhecida e informe sua leitura. Os outros dois valores são atualizados imediatamente. A unidade opcional identifica a leitura e os cinco pontos de calibração. Alterar o rótulo não converte unidades.

Para um transmissor de temperatura ajustado a −50 °C em 4 mA e 150 °C em 20 mA, uma medição de 12 mA está no meio da faixa. A temperatura é 50 °C. Aqui 4 mA representa o início da faixa mesmo com temperatura abaixo de zero.

## Como encontrar a corrente esperada?

A faixa de corrente é 16 mA. Com `A` e `B` como valores em 4 e 20 mA, a fração da faixa é `f = (I − 4) / 16` para corrente em mA. O valor de processo é `A + f × (B − A)`. Para calcular a partir de `x`, use `f = (x − A) / (B − A)` e `I = 4 + 16 × f`.

No exemplo, 100 °C corresponde a 75% da faixa, então são esperados 16 mA. Faixas descendentes também funcionam. Com 10 bar em 4 mA e 0 bar em 20 mA, 8 mA resultam em 7,5 bar.

## Verificando um transmissor ou entrada de CLP

Copie a tabela para comparar as leituras esperadas em 4, 8, 12, 16 e 20 mA com o visor ou CLP. Se medir tensão em um resistor conhecido, use primeiro a [lei de Ohm](/pt/tools/ohms-law-calculator/). Por exemplo, 3 V em 250 Ω resultam em 12 mA.

Valores fora da faixa são extrapolados. Um dispositivo pode limitar a saída ou sinalizar falha. Consulte a documentação antes de interpretá-los. O cálculo supõe um sinal linear. Para pressão diferencial que ainda precisa de extração de raiz quadrada, a porcentagem da faixa de pressão não é a porcentagem da vazão. Para outras faixas lineares use a [interpolação linear](/pt/tools/linear-interpolation-calculator/).
