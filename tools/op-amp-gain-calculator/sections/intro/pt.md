## Calcule o ganho do amplificador operacional ou escolha um resistor de realimentação

Selecione um amplificador inversor, um amplificador não inversor ou um seguidor de tensão. Escolha **Ganho em malha fechada** para calcular o ganho com dois resistores, ou **Resistência de realimentação** para encontrar o valor que dá o ganho desejado. O esquema indica o resistor de entrada Rᵢₙ, o resistor de referência Rg e o resistor de realimentação Rf conforme o circuito escolhido. O seguidor de tensão liga a saída diretamente à entrada inversora e tem ganho unitário.

Um amplificador inversor tem ganho com sinal de −Rf/Rᵢₙ. Um amplificador não inversor tem ganho de 1 + Rf/Rg. Por exemplo, um resistor de referência de 10 kΩ e um resistor de realimentação de 90 kΩ resultam em um ganho não inversor de 10 V/V. Com uma referência de 0 V, uma entrada de 0,2 V resulta em uma saída ideal de 2 V.

## Ajuste a tensão de referência e confira a excursão da saída

Os circuitos com resistores usam Vout = Vref + A × (Vin − Vref), em que A é o ganho com sinal. No circuito inversor, Vref é ligada à entrada não inversora. No circuito não inversor, Rg é ligado a Vref. Ajuste a referência para 0 V se o circuito tiver referência no terra ou informe a tensão de polarização desejada.

Defina os limites inferior e superior de excursão da saída para o dispositivo e a carga que você pretende usar. A calculadora mostra a tensão ideal de saída e aplica o limite correspondente se essa tensão ficar fora da faixa indicada. Por exemplo, se a saída ideal for 6 V e o limite superior for 4,5 V, a saída limitada será 4,5 V. Consulte a folha de dados do dispositivo para verificar a excursão da saída com a tensão de alimentação e a carga do circuito.

## O que o modelo ideal abrange

A calculadora usa realimentação resistiva ideal e os limites de saída que você indicar. O valor da resistência de realimentação é calculado de forma exata a partir do ganho desejado antes de ser arredondado para exibição. Se escolher um resistor de valor comercial próximo, informe esse valor no modo de cálculo do ganho para conferir o resultado. Verifique separadamente a faixa de tensão de modo comum na entrada, a tensão de offset, a largura de banda, a taxa máxima de variação da saída e a corrente de saída do componente real.
