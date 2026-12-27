## ¿Cómo creo un mapa de árbol a partir de una hoja de cálculo?

Copia las columnas de grupo, elemento y valor en ese orden. Repite el nombre del grupo en cada fila. Si solo tienes elementos y valores, desactiva la columna de grupos. Si incluyes los encabezados, marca la opción de la primera fila. Cuando uses coma decimal, pega celdas separadas por tabulaciones o elige el punto y coma como separador.

En el ejemplo de presupuesto de viaje, el grupo Transporte incluye 240 para el tren, 60 para el bus y 100 para el taxi. En total suman 400 de los 1000 del presupuesto. Si introduces el gasto de tren en dos filas con el nombre Tren y los valores 150 y 90, el gráfico los reúne en un solo rectángulo de valor 240.

## ¿Cómo interpreto los rectángulos?

El área indica la proporción de cada elemento respecto al total. El tren ocupa el 24 % del mapa y su área es cuatro veces la del bus. Todos los gastos de transporte forman un rectángulo que ocupa el 40 % del gráfico. Si un nombre aparece en dos grupos, tiene un rectángulo independiente en cada uno.

Solo los valores positivos tienen área. Omite las filas con valor cero. Usa un [gráfico de barras](../bar-chart-maker/) para importes positivos y negativos o para comparar valores cercanos. Si importa la posición de las filas y columnas, conviene un [mapa de calor](../heatmap-maker/).

## ¿Cómo comparto el gráfico?

Elige valores, porcentajes o nombres para las etiquetas. Antes de exportar, consulta en la tabla los datos de los rectángulos pequeños. Usa PNG para una diapositiva o un mensaje y SVG para conservar la nitidez al cambiar de tamaño. Ambos archivos incluyen el gráfico y la leyenda de grupos.
