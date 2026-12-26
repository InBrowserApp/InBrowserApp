## ¿Qué modo del 555 debo usar?

Elige **Astable** para una señal repetitiva, como un LED intermitente o un generador de tonos. Elige **Monoestable** para un pulso tras un disparo. Introduce las resistencias y la capacitancia de temporización y selecciona sus unidades. La gráfica muestra la salida ideal en el pin 3. El ciclo de trabajo es el porcentaje de cada período en que la salida permanece en alto.

## Frecuencia y ciclo de trabajo astables

En el oscilador NE555 clásico, RA conecta la alimentación positiva al pin de descarga 7. RB conecta el pin 7 con los pines 2 y 6, unidos entre sí. El condensador conecta esa unión con tierra. Se carga a través de ambas resistencias desde un tercio hasta dos tercios de la tensión de alimentación y se descarga a través de RB.

Con resistencia en ohmios y capacitancia en faradios, los tiempos se expresan en segundos. El tiempo en alto es `ln(2) × (RA + RB) × C` y el tiempo en bajo es `ln(2) × RB × C`. Su suma es el período. La frecuencia es el inverso del período; el tiempo en alto dividido por el período da el ciclo de trabajo.

Con **10 kΩ, 47 kΩ y 10 µF**, la salida permanece en alto unos 395,1 ms y en bajo 325,8 ms. Esto da **1,387 Hz** y un ciclo de trabajo del **54,81%**. Con resistencias positivas, este circuito siempre supera el 50% porque la carga tarda más que la descarga.

## Ancho del pulso monoestable

Una resistencia conecta la alimentación a los pines 6 y 7, y el condensador conecta esa unión a tierra. Un pulso breve en bajo en el pin 2 inicia la temporización. El condensador se carga desde cero hasta dos tercios de la tensión de alimentación. El pulso de salida dura `ln(3) × R × C`, que suele redondearse a `1.1 × R × C`. Con 10 kΩ y 10 µF son unos **109,86 ms**.

Las estimaciones suponen umbrales ideales y el circuito estándar sin diodos de dirección. Las tolerancias, las fugas del condensador y los retardos de conmutación afectan a los tiempos reales. Consulta la hoja de datos del componente. Usa la [calculadora de constante de tiempo RC](../rc-time-constant-calculator/) para explorar la tensión del condensador o la [calculadora de resistencia para LED](../led-resistor-calculator/) para elegir una resistencia limitadora de corriente.
