## Cómo sumar decibelios

Dos ventiladores independientes que producen cada uno 60 dB en tu escritorio dan juntos unos **63,01 dB**. Diez ventiladores iguales dan 70 dB. Los decibelios usan una escala logarítmica, por lo que duplicar la energía sonora añade unos 3 dB. Esto no significa que el sonido parezca el doble de fuerte.

Introduce el nivel de cada fuente por separado en la misma posición de escucha. Añade filas para más fuentes. La calculadora convierte cada nivel en una razón lineal, suma las razones y vuelve a convertir a decibelios.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Una fuente más silenciosa puede tener poco efecto. Combinar 70 dB y 60 dB da unos 70,41 dB, solo 0,41 dB por encima de la fuente más intensa.

## Cómo restar el ruido de fondo

Mide el total con el equipo funcionando; después apágalo y mide el fondo sin mover el medidor. Para un total de 65 dB y un fondo de 60 dB, la diferencia es de 5 dB, pero el equipo por sí solo aporta unos **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

El total debe superar el fondo. Una diferencia inferior a 3 dB hace que la estimación sea sensible a errores de medición. Vuelve a intentarlo cuando la sala esté más silenciosa.

## ¿Qué lecturas puedo combinar?

Usa fuentes independientes y simultáneas con una referencia, ponderación de frecuencia y tiempo de promediado comunes. Por ejemplo, mantén todas las lecturas en dB(A) e interpreta el resultado en dB(A). Evita mezclar lecturas con ponderación A y C.

Las señales sincronizadas en fase pueden reforzarse o cancelarse. Las mediciones realizadas en periodos sucesivos requieren un promedio temporal para calcular la exposición. Para mediciones de salas, consulta la [calculadora de tiempo de reverberación](/es/tools/reverberation-time-calculator/) y la [calculadora de modos de sala](/es/tools/room-mode-calculator/).
