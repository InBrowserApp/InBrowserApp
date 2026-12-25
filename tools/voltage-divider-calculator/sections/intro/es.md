## Cómo calcular un divisor de tensión

Elige la incógnita. Introduce la tensión de entrada y ambas resistencias, o la tensión de salida deseada y una resistencia. R1 conecta la alimentación con la salida y R2 conecta la salida a tierra. Elige Ω, kΩ o MΩ. Sin carga circula la misma corriente por ambas resistencias y la salida es la tensión en R2.

`Vout = Vin × R2 / (R1 + R2)`

Con 5 V y dos resistencias de 10 kΩ se obtienen **2,5 V**. Para obtener 2 V de 5 V con R1 = 15 kΩ, selecciona R2: se necesitan **10 kΩ**.

## Por qué cae la tensión con carga

Una carga resistiva RL entre salida y tierra está en paralelo con R2. Sustituye R2 por `R2 × RL / (R2 + RL)`. Con las dos resistencias de 10 kΩ, una carga de 10 kΩ reduce la rama inferior a 5 kΩ. La salida cae a unos **1,667 V** y la corriente de entrada es de unos 0,333 mA. Para calcular R2, la resistencia necesaria de la rama inferior es `R1 × Vout / (Vin − Vout)`. Debe ser menor que RL; de lo contrario ningún valor positivo finito de R2 alcanza el objetivo.

## Elegir resistencias prácticas

Este modelo supone una fuente de corriente continua ideal y resistencias fijas. Usa el divisor para señales o referencias; una corriente variable puede alterar mucho la tensión. Comprueba tolerancias y límites de entrada. Usa la [ley de Ohm](/tools/ohms-law-calculator/) para la potencia disipada o el [DC Circuit Lab](/tools/dc-circuit-lab/) para las caídas de tensión.
