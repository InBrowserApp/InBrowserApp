## Cómo introducir un sistema de ecuaciones lineales

Elige 2 × 2 para dos ecuaciones con las incógnitas x e y, o 3 × 3 para tres ecuaciones con x, y, z. Pasa los términos con incógnitas a la izquierda y los términos independientes a la derecha. Introduce los coeficientes en el mismo orden en cada fila. Para `x − 2y = 5`, escribe `1`, `-2` y `5`. Si falta una incógnita, escribe 0. Usa fracciones como `1/3` para evitar redondeos.

Una taquilla vendió siete entradas por un total de 18 euros. Cada entrada infantil cuesta 2 euros y cada entrada de adulto, 3 euros. Si x es el número de entradas infantiles e y el de entradas de adulto, las ecuaciones son `x + y = 7` y `2x + 3y = 18`. Se vendieron tres entradas infantiles y cuatro de adulto. Sustituye los valores para comprobar el número de entradas, `3 + 4 = 7`, y la recaudación, `2 × 3 + 3 × 4 = 18`.

## El método de Gauss-Jordan paso a paso

La matriz ampliada tiene una fila por ecuación. La última columna contiene los términos independientes. El método de Gauss-Jordan permite intercambiar filas, dividir una fila por un número distinto de cero o sumar a una fila un múltiplo de otra. Estas operaciones conservan las soluciones del sistema.

En el ejemplo, `R2 ← R2 − 2 × R1` indica que hay que restar a la segunda fila el doble de la primera. Así se obtiene `y = 4`. Al restar ese valor de 7 se obtiene `x = 3`.

## ¿Cuántas soluciones tiene el sistema?

- **Solución única**. Cada incógnita tiene un valor determinado.
- **Sin solución**. Una fila da lugar a una contradicción como `0 = 3`.
- **Infinitas soluciones**. Hay al menos una incógnita libre y ninguna contradicción. En el sistema formado por `x + y = 7` y `2x + 2y = 14`, puedes asignar a y cualquier valor real t. Entonces `x = 7 − t`.
