## Cómo calcular un filtro de cruce pasivo de dos vías

Introduce la frecuencia de cruce en hercios y la impedancia de cada altavoz en ohmios. Si dispones de curvas de impedancia, usa como aproximación el módulo de la impedancia cerca de la frecuencia de cruce. La impedancia nominal solo sirve como referencia inicial. La resistencia en corriente continua medida con un multímetro puede ser muy distinta.

Ambas vías se conectan a la misma salida del amplificador. Los dos círculos de la izquierda de cada esquema son los terminales de entrada. El rectángulo de la derecha representa el altavoz como una resistencia. El woofer lleva una bobina (L) en serie para atenuar los agudos. El tweeter lleva un condensador (C) en serie para atenuar los graves. Los filtros de segundo orden añaden un componente en paralelo con cada altavoz.

## ¿Qué filtro conviene elegir?

Un filtro de primer orden tiene una pendiente de 6 dB por octava. Las dos opciones de segundo orden tienen una pendiente de 12 dB por octava. Estas pendientes se alcanzan en la banda de rechazo, lejos del cruce. En la frecuencia de cruce, la atenuación por vía es de unos 3 dB en el filtro de primer orden y en el Butterworth de segundo orden. En el Linkwitz–Riley de segundo orden es de unos 6 dB por vía.

Por ejemplo, a 2500 Hz con un woofer de 8 Ω y un tweeter de 6 Ω, el filtro Butterworth de segundo orden usa **0,7203 mH en serie y 5,627 µF en paralelo** para el woofer. Para el tweeter usa **7,503 µF en serie y 0,5402 mH en paralelo**.

## Fórmulas y límites prácticos

Con la frecuencia angular `ω = 2πf` y la resistencia `R` de cada vía, en primer orden se usa `L = R/ω` para el woofer y `C = 1/(ωR)` para el tweeter. En segundo orden se usan `L = R/(ωQ)` y `C = Q/(ωR)` en cada vía. Usa `Q = 1/√2` para Butterworth y `Q = 0.5` para Linkwitz–Riley. Las fórmulas dan los resultados en henrios y faradios.

En el cruce, las dos salidas ideales de segundo orden presentan un desfase de 180°. Con un Linkwitz–Riley de segundo orden y los altavoces alineados, es habitual invertir la polaridad de uno de ellos. La polaridad adecuada depende de la respuesta y la posición de los altavoces. Comprueba la frecuencia mínima de cruce y la pendiente recomendadas para el tweeter, los valores nominales de los componentes y la carga del amplificador. Mide la respuesta de la caja acústica terminada, ya que la impedancia, la sensibilidad y la resistencia de la bobina influyen en el resultado.

Usa la [calculadora de reactancia](../reactance-calculator/) para comprobar un componente a una frecuencia determinada y la [calculadora SPL para altavoces](../speaker-spl-calculator/) para estimar el nivel sonoro en el punto de escucha.
