## ¿Qué exposición al ruido equivale al 100 %?

Cuatro horas a **85 dBA** aportan el **50 %** de la dosis diaria recomendada. Una hora a **91 dBA** añade otro **50 %**. En conjunto, esas cinco horas alcanzan el **100 %**, equivalente a **85 dBA durante ocho horas** según la regla de 3 dB de NIOSH.

Introduce el nivel sonoro representativo con ponderación A y el tiempo de cada tarea sucesiva. Para 90 minutos, introduce 1 hora y 30 minutos. Deja vacío el campo de tiempo que no utilices. Añade hasta 20 periodos que sumen como máximo 24 horas. Si varias máquinas funcionan a la vez, utiliza el nivel combinado en la posición de la persona trabajadora durante ese periodo. La [calculadora de decibelios](../decibel-calculator/) permite combinar fuentes independientes simultáneas.

## Cómo se calcula la dosis diaria de ruido

El [límite de exposición recomendado por NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) es de 85 dBA durante ocho horas. Cada aumento de 3 dB reduce a la mitad el tiempo que aporta la misma dosis. Por ejemplo, dos horas a 88 dBA aportan tanto como cuatro horas a 85 dBA.

Para un nivel L en dBA, el tiempo de referencia en horas es `T = 8 × 2^((85 − L) / 3)`. Divide cada duración en horas por su tiempo de referencia y suma las fracciones para obtener D. La dosis diaria es `100 × D` por ciento. El promedio ponderado de ocho horas en dBA es `85 + 3 × log₂(D)`. Solo se redondean los resultados mostrados.

## ¿Qué mediciones debo utilizar?

Utiliza mediciones calibradas a la altura del oído. Los [ajustes del dosímetro de NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) establecen un umbral de 80 dBA. Omite los periodos estables por debajo de 80 dBA. Para ruido fluctuante, especialmente alrededor de ese umbral, utiliza un dosímetro personal. Una única medición puntual puede pasar por alto intervalos ruidosos.

Esta estimación solo cubre los periodos introducidos. No puede evaluar el ruido de impacto, tener en cuenta el ajuste de los protectores auditivos ni certificar el cumplimiento de la normativa laboral. Una dosis inferior al 100 % no garantiza protección frente a la pérdida auditiva. Otras normas pueden usar un umbral o una tasa de intercambio diferentes.
