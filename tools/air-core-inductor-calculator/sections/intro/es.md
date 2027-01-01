## Cómo medir una bobina con núcleo de aire

Usa una bobina cilíndrica sin núcleo magnético, con una sola capa de espiras equidistantes. Mide el diámetro medio **D** entre los centros del hilo en lados opuestos. Si enrollas un hilo de 1 mm de diámetro incluido el aislamiento, bien ajustado a un soporte de 24,4 mm, el diámetro medio es de **25,4 mm**. La longitud del bobinado **ℓ** se mide a lo largo del eje, sin incluir los terminales. Es distinta de la longitud del hilo en el carrete.

Elige una unidad de longitud para ambas dimensiones. Para estimar la inductancia de una bobina existente, selecciona «Inductancia» y cuenta las espiras completas. Para diseñar una bobina, selecciona «Número de espiras» e introduce la inductancia deseada en nH, µH o mH.

## Fórmula de Wheeler para una sola capa

Con el radio medio `r = D / 2` y la longitud del bobinado `ℓ` en pulgadas, la inductancia aproximada en microhenrios es `L = r² × N² / (9r + 10ℓ)`. La calculadora convierte las medidas métricas a razón de 25,4 mm por pulgada.

Para una bobina de 1 pulgada de diámetro, 1 pulgada de longitud y 20 espiras, el cálculo da `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)`, unos **6,90 µH**. Al duplicar las espiras sin cambiar el diámetro ni la longitud, la inductancia estimada se cuadruplica.

## ¿Cuántas espiras hacen falta para 10 µH?

Con las mismas dimensiones, al despejar N se obtienen unas **24,08 espiras**. A igual longitud de bobinado, 24 espiras dan unos 9,93 µH y 25 espiras unos 10,78 µH. Ajusta la separación para mantener la longitud del bobinado. Si el hilo no cabe, cambia las dimensiones y repite el cálculo. El [conversor de calibres de cable AWG](/es/tools/awg-wire-size-converter/) indica el diámetro del hilo desnudo. Deja espacio adicional para el aislamiento.

## Cuándo medir la inductancia real

La aproximación funciona mejor cuando la longitud del bobinado supera 0,4 veces el diámetro. Un número muy bajo de espiras, una separación amplia, los metales cercanos y la capacitancia parásita pueden alterar el resultado. Los núcleos de ferrita, los bobinados multicapa y las espirales planas requieren otros modelos. Para sintonizar el circuito, mide la inductancia de la bobina terminada con un inductómetro y usa el valor medido en la [calculadora de frecuencia de resonancia LC](/es/tools/lc-resonant-frequency-calculator/).
