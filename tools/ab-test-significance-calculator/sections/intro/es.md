## Cómo comparar dos tasas de conversión

Usa una fila de datos por grupo. Para una prueba de registro, introduce los visitantes únicos asignados a cada versión y cuántos se registraron. Usa el mismo periodo de observación y definición de conversión en ambos grupos. Un visitante que se registre dos veces cuenta una sola vez.

En el ejemplo convierten 100 de 1000 visitantes en A y 120 de 1000 en B. Las tasas son del 10 % y del 12 %.

- **Diferencia absoluta** significa B menos A. El aumento es de 2 puntos porcentuales.
- **Cambio relativo** divide la diferencia por A. El aumento es del 20 %. Cuando A es cero, esta razón no está definida, pero la diferencia en puntos sigue siendo válida.

## ¿Es estadísticamente significativa la diferencia?

La prueba z bilateral pregunta si las tasas difieren en cualquier dirección. Bajo la hipótesis de probabilidades de conversión iguales, suma los visitantes que convirtieron en ambos grupos y divide por el total de visitantes para obtener r. Para tamaños de grupo nA y nB, el error estándar es `√(r × (1 − r) × (1/nA + 1/nB))`. Divide la diferencia de proporciones por este error para obtener z.

El valor p es la probabilidad, bajo esa hipótesis, de un estadístico al menos tan extremo en cualquiera de las dos direcciones. En el ejemplo es aproximadamente 0,153, por encima del umbral de 0,05. Los datos no establecen una diferencia. Esto no demuestra que las versiones rindan igual. Un cambio estadísticamente significativo también puede ser demasiado pequeño para justificar su implantación.

## Cuándo usar esta prueba

Usa grupos independientes asignados aleatoriamente y una única comparación planificada de antemano. Comprobar repetidamente y detenerse cuando p baja de 0,05 aumenta los falsos positivos. Varias variantes o métricas también requieren ajustes.

Esta calculadora no realiza la prueba z si algún grupo tiene menos de 10 conversiones o 10 no conversiones, ya sea observadas o esperadas bajo tasas iguales. Para obtener los recuentos esperados, multiplica el tamaño de cada grupo por la tasa combinada r y por 1−r, respectivamente. Para recuentos escasos considera la prueba exacta de Fisher. Para saber más sobre probabilidades de cola normal, consulta la [calculadora de distribuciones de probabilidad](/es/tools/probability-distribution-calculator/).
