## ¿Cuánta potencia necesitan mis auriculares?

Busca la sensibilidad y la impedancia nominal de tus auriculares con cable. Elige la unidad de la ficha técnica. **dB/mW** indica el nivel de presión sonora (SPL) a 1 milivatio. **dB/V**, a 1 voltio RMS. El selector determina cómo se interpreta el valor introducido y el resultado muestra la sensibilidad equivalente en la otra unidad. Si la ficha solo indica dB, consulta al fabricante si la medición se hizo a 1 mW o a 1 V.

Introduce el nivel objetivo y un margen para picos breves. Por ejemplo, 80 dB SPL con 20 dB de margen requieren una salida capaz de 100 dB SPL. Es un ejemplo para dimensionar el amplificador. La exposición prolongada a niveles altos puede dañar la audición.

## De sensibilidad a milivatios y voltios

Con 100 dB/mW y 32 Ω, alcanzar 100 dB SPL requiere **1 mW por canal**, unos 0,179 V RMS y 5,59 mA RMS. La sensibilidad equivalente es 114,95 dB/V. A la misma impedancia, unos auriculares de 100 dB/V necesitan 1 V RMS o 31,25 mW para el mismo nivel.

Sea R la impedancia en ohmios y L el nivel objetivo más el margen. Para sensibilidad S en dB/mW, calcula la potencia P en milivatios. Si está en dB/V, resta primero `10 × log₁₀(1000 / R)` para obtener S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Comparar un DAC o amplificador de auriculares

Compara el resultado con la potencia por canal del amplificador a la misma impedancia. Un dato a 32 Ω no indica por sí solo la tensión disponible a 300 Ω. La tensión y corriente son valores RMS para el nivel elegido. Los picos instantáneos pueden ser mayores.

La estimación trata los auriculares como carga resistiva. Impedancia y sensibilidad pueden variar con frecuencia, ajuste y medición. El resultado no mide la exposición real ni predice la posición del volumen. Usa la [calculadora de la ley de Ohm](/es/tools/ohms-law-calculator/) para valores eléctricos o la [calculadora de decibelios](/es/tools/decibel-calculator/) para combinar niveles independientes.
