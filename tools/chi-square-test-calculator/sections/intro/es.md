## Cómo comprobar si dos variables están asociadas

Usa una fila por grupo y una columna por cada respuesta posible. Introduce frecuencias de observaciones independientes. Cada persona o elemento debe aparecer en una sola celda. Omite porcentajes, encabezados y totales. Puedes pegar celdas directamente desde una hoja de cálculo.

Supongamos que dos tiendas encuestan cada una a 60 clientes diferentes sobre su opción de entrega preferida. Las columnas representan, en ese orden, recogida, entrega estándar y entrega exprés.

```text
30  20  10
10  20  30
```

## Cómo calcular las frecuencias esperadas y χ²

Si la tienda y la preferencia son independientes, cada frecuencia esperada es el total de la fila multiplicado por el total de la columna y dividido por el tamaño de la muestra. Aquí cada celda tiene una frecuencia esperada de 60 × 40 ÷ 120 = **20**. La tabla esperada sigue el mismo orden que los datos introducidos.

Para cada celda, divide el cuadrado de la diferencia entre las frecuencias observada y esperada por la frecuencia esperada. La primera celda aporta (30 − 20)² ÷ 20 = 5. La suma de las seis contribuciones da **χ² = 20**. Los grados de libertad son (filas − 1) × (columnas − 1), es decir, **2**.

## ¿Qué significa el valor p?

Bajo la hipótesis de independencia, la probabilidad aproximada de obtener un estadístico al menos tan grande es **0,0000454**. Esto indica una asociación, pero no demuestra causalidad. La V de Cramér describe la intensidad de la asociación en una escala de 0 a 1. En este ejemplo es aproximadamente **0,408**.

La calculadora usa la prueba de Pearson sin corrección de continuidad de Yates, por lo que los resultados de una tabla de 2 × 2 pueden diferir de los de programas que sí la aplican. Las frecuencias esperadas pequeñas debilitan la aproximación. Para una tabla de 2 × 2 con frecuencias bajas, considera la prueba exacta de Fisher. Para comparar las medias de dos grupos en lugar de frecuencias, usa la [prueba t para dos muestras](../two-sample-t-test-calculator/).
