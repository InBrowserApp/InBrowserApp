## Qual modo do 555 devo usar?

Escolha **Astável** para um sinal repetitivo, como um LED piscante ou gerador de tom. Escolha **Monoestável** para um pulso após um disparo. Informe as resistências e a capacitância de temporização e selecione as unidades. O gráfico mostra a saída ideal no pino 3. O ciclo de trabalho é a porcentagem de cada período em que a saída fica em nível alto.

## Frequência e ciclo de trabalho astáveis

No oscilador NE555 clássico, RA liga a alimentação positiva ao pino de descarga 7. RB liga o pino 7 aos pinos 2 e 6, unidos entre si. O capacitor liga essa junção ao terra. Ele carrega pelos dois resistores de um terço a dois terços da tensão de alimentação e descarrega por RB.

Com resistência em ohms e capacitância em farads, os tempos são em segundos. O tempo em nível alto é `ln(2) × (RA + RB) × C` e o tempo em nível baixo é `ln(2) × RB × C`. A soma é o período. A frequência é o inverso do período; o tempo alto dividido pelo período fornece o ciclo de trabalho.

Com **10 kΩ, 47 kΩ e 10 µF**, a saída fica em nível alto por cerca de 395,1 ms e baixo por 325,8 ms. Isso resulta em **1,387 Hz** e **54,81%** de ciclo de trabalho. Com resistores positivos, esse circuito sempre ultrapassa 50%, pois a carga demora mais que a descarga.

## Largura do pulso monoestável

Um resistor liga a alimentação aos pinos 6 e 7, e o capacitor liga essa junção ao terra. Um breve pulso em nível baixo no pino 2 inicia a temporização. O capacitor carrega de zero a dois terços da tensão de alimentação. O pulso de saída dura `ln(3) × R × C`, frequentemente arredondado para `1.1 × R × C`. Com 10 kΩ e 10 µF, são cerca de **109,86 ms**.

As estimativas consideram limiares ideais e o circuito padrão sem diodos de direcionamento. Tolerâncias, fuga do capacitor e atrasos de comutação afetam os tempos reais. Consulte a folha de dados do componente. Use a [calculadora de constante de tempo RC](../rc-time-constant-calculator/) para explorar a tensão do capacitor ou a [calculadora de resistor para LED](../led-resistor-calculator/) para escolher um resistor limitador de corrente.
