## Trace a resposta em frequência de um filtro RC ou RLC

Escolha um filtro passa-baixas, passa-altas ou passa-faixa e informe os valores dos componentes em unidades como kΩ, nF ou mH. Os dois diagramas de Bode compartilham um eixo logarítmico de frequência. O ganho em decibéis mostra como o filtro altera a amplitude de um sinal senoidal de entrada. A fase em graus indica a defasagem da saída em relação à entrada. Mova o marcador ou digite uma frequência para consultar os valores exatos. Os diagramas se concentram na região do corte ou da ressonância.

O esquema indica em qual componente a tensão de saída é medida. Em um circuito RC, a saída é tomada nos terminais do capacitor para o filtro passa-baixas e nos terminais do resistor para o passa-altas. Em um circuito RLC em série, a saída é tomada nos terminais do capacitor para o filtro passa-baixas, do resistor para o passa-faixa ou do indutor para o passa-altas.

## Frequência de corte, ressonância e largura de banda

Em um filtro RC, a frequência de corte é 1/(2πRC). Nesse ponto, o módulo vale 1/√2 da tensão na banda passante, ou cerca de −3,01 dB. Por exemplo, um resistor de 1 kΩ e um capacitor de 100 nF resultam em uma frequência de corte de aproximadamente 1,59 kHz. No corte, a fase é de −45° para o filtro passa-baixas e de +45° para o passa-altas.

Em um circuito RLC em série, as reatâncias indutiva e capacitiva se cancelam em 1/(2π√(LC)). O fator de qualidade Q é √(L/C)/R. Quanto maior o Q, mais estreita a banda passante do filtro passa-faixa. Sua largura de banda a −3 dB é R/(2πL). Nos filtros RLC passa-baixas e passa-altas, a frequência exibida é a de ressonância do circuito em série. O ganho nessa frequência depende de Q. O pico do módulo e o corte podem ocorrer em outra frequência.

## Qual modelo os diagramas usam?

O cálculo usa componentes ideais, uma fonte de impedância nula e uma saída sem carga. A resistência da fonte, uma carga conectada à saída e as perdas dos componentes reais podem modificar a resposta, principalmente perto da ressonância. Use as curvas para comparar valores e prever tendências antes de incluir esses detalhes no modelo do circuito ou fazer medições em um protótipo.
