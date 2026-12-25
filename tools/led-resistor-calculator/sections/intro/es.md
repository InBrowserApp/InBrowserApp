## Cómo elegir una resistencia para un LED

Introduce el voltaje de alimentación CC, el voltaje directo de un LED a la corriente prevista, esa corriente en miliamperios y el número de LED idénticos en serie. Usa la ficha técnica del LED. El voltaje directo varía con el componente, la corriente y la temperatura, incluso entre LED del mismo color.

Con una alimentación de **5 V**, un LED de **2 V** y una corriente objetivo de **12 mA**, la resistencia produce una caída de 3 V. La resistencia calculada es 250 Ω. El primer valor E24 igual o superior es **270 Ω**. Con los voltajes indicados, la corriente es de unos 11,11 mA y la resistencia disipa 33,33 mW.

## Fórmula de resistencia en serie y valores E24

Resta el voltaje combinado de los LED al voltaje de alimentación. Divide el voltaje restante entre la corriente objetivo en amperios mediante la [ley de Ohm](/es/tools/ohms-law-calculator/). Con corriente en miliamperios, la fórmula en ohmios es `R = 1000 × (Vs − N × Vf) / I`. Si la alimentación no cubre todas las caídas de los LED dejando voltaje para la resistencia, reduce el número de LED en serie.

E24 es una serie de 24 valores de resistencia preferidos por década. Redondear hacia arriba mantiene la corriente estimada en el objetivo o por debajo en condiciones nominales. Usa la [calculadora de código de colores de resistencias](/es/tools/resistor-color-code-calculator/) para comprobar las bandas.

## ¿Qué potencia nominal necesito?

La potencia de la resistencia en vatios es `P = V² / R`, donde V es el voltaje en la resistencia. Comprueba el voltaje máximo de alimentación, el voltaje directo mínimo del LED y la resistencia mínima incluida la tolerancia. Ten en cuenta el calor y la curva de reducción del fabricante. No uses la corriente máxima absoluta del LED como objetivo.

Usa una resistencia independiente para cada rama en paralelo. Esta calculadora cubre circuitos indicadores de CC de baja tensión. Los LED de alta potencia suelen necesitar un controlador de corriente constante.
