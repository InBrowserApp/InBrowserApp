## Cómo calcular el riesgo relativo a partir de una tabla 2×2

Compara dos grupos independientes observados durante el mismo periodo. Introduce el número de eventos en la primera columna y el número sin evento en la segunda. Cuenta cada observación una sola vez. El grupo B es la referencia. Puedes pegar un rango de dos filas de una hoja de cálculo sin etiquetas ni totales. Los cálculos permanecen en tu navegador.

Por ejemplo, supongamos que 20 de 100 pedidos del almacén A llegaron tarde, frente a 10 de 100 del almacén B. Carga el ejemplo o pega estas frecuencias.

```text
20 80
10 90
```

El riesgo de entrega tardía es del 20 % en A y del 10 % en B. El riesgo relativo es 2, por lo que una entrega tardía fue dos veces más probable en A. La diferencia absoluta es de 10 puntos porcentuales. Al intercambiar las filas, la razón de riesgos es 0,5 y la diferencia es de −10 puntos porcentuales.

## Razón de riesgos y odds ratio

El riesgo divide el número de eventos entre el total del grupo. Las odds dividen los eventos entre los casos sin evento. En el ejemplo, la odds ratio es `(20/80)/(10/90) = 2.25`. Las odds son un 125 % mayores, mientras que el riesgo es un 100 % mayor. Las dos razones pueden diferir considerablemente cuando los eventos son frecuentes.

Si las observaciones se seleccionaron según el resultado, como en un estudio de casos y controles, las proporciones de las filas generalmente no permiten estimar los riesgos poblacionales. Usa la odds ratio para ese diseño. Para observaciones emparejadas de los mismos sujetos, considera la [prueba de McNemar](../mcnemar-test-calculator/).

## Interpretar los intervalos de confianza del 95 %

La calculadora usa el método logarítmico de Katz para el riesgo relativo y el de Woolf para la odds ratio muestral. Cada intervalo se calcula en escala logarítmica y se transforma de nuevo. En el ejemplo, los intervalos aproximados van de 0,987 a 4,05 para RR y de 0,994 a 5,09 para OR. Ambos incluyen 1, por lo que los datos son compatibles con la ausencia de diferencia pese a las estimaciones puntuales.

Una celda con cero impide calcular ambos intervalos. La calculadora conserva las frecuencias originales sin sumar 0,5. Para muestras independientes pequeñas, la [prueba exacta de Fisher](../fishers-exact-test-calculator/) ofrece una prueba exacta de asociación. Para estimar una sola tasa de eventos, usa la [calculadora de intervalos de confianza](../confidence-interval-calculator/).
