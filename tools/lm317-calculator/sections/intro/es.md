## ¿Qué resistencias fijan la tensión de salida del LM317?

El LM317 mantiene unos 1,25 V entre OUT y ADJ. Conecta R1 entre OUT y ADJ y R2 entre ADJ y masa. Por R1 circulan `1.25 / R1` amperios. El terminal de ajuste aporta una pequeña corriente adicional a R2. Cuanto mayor es R2, más se nota la tensión adicional que genera esa corriente.

- Para comprobar un par de resistencias, usa `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)`.
- Para elegir R2 según la tensión deseada, usa `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)`.

En las fórmulas, usa ohmios y amperios. La calculadora admite microamperios, de modo que 50 µA equivalen a 0,00005 A. Para una salida de 1,25 V, R2 vale cero y ADJ se conecta directamente a masa.

## ¿Cuánto puedes acercarte a 5 V?

Con R1 de 240 Ω y una corriente de ajuste típica de 50 µA, para obtener 5 V necesitas una R2 de unos **713,15 Ω**. El valor E24 más cercano es 680 Ω, que da **4,82567 V**. En caso de empate, la calculadora elige la resistencia menor. Para acercarte más, prueba la [calculadora de combinaciones de resistencias](../resistor-combination-calculator/) y comprueba aquí el par resultante.

Con R2 de 720 Ω y una corriente de 0 µA, la fórmula simplificada da 5 V. Con 50 µA, las mismas resistencias dan **5,036 V**. Son valores nominales. La tensión de referencia, la corriente de ajuste y las tolerancias de las resistencias influyen en la salida medida.

## ¿Por qué puede variar la tensión medida?

La [ficha técnica del LM317 de TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) indica que la corriente mínima de carga puede llegar a 10 mA con una diferencia de 40 V entre entrada y salida. Con R1 de 240 Ω, por ella solo circulan unos 5,21 mA. Sin suficiente carga adicional, la salida puede superar la estimación.

Para mantener la regulación, la tensión de entrada puede tener que superar a la de salida hasta en 3 V. Comprueba los límites de diferencia de tensión entre entrada y salida, corriente de carga y potencia del componente. La potencia que el regulador disipa en forma de calor es aproximadamente la caída de tensión multiplicada por la corriente de carga. Usa la [calculadora de disipadores de calor](../heat-sink-calculator/) para estimar la temperatura de unión.
