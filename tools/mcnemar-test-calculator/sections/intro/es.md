## Cuándo usar la prueba de McNemar

Use esta prueba cuando cada persona o elemento tenga dos resultados de sí/no. Por ejemplo, compare las respuestas a una misma pregunta antes y después de un taller. Los pares deben ser independientes entre sí. Incluya solo pares completos. Los totales separados de ambos momentos no indican cuántas personas cambiaron de respuesta.

También puede comparar dos clasificadores con el mismo conjunto de prueba. Use el primer modelo para las filas y el segundo para las columnas. Cuente una predicción correcta como sí y un error como no. Una [matriz de confusión](../confusion-matrix-calculator/) separada para cada modelo no indica si fallaron en los mismos casos.

## Cómo introducir una tabla apareada

Pegue estas dos filas en cualquier celda o cargue el ejemplo. La primera fila contiene a quienes respondieron sí antes. La primera columna contiene a quienes respondieron sí después.

```text
18  2
12  18
```

De 50 personas, 18 respondieron sí ambas veces y 18 respondieron no ambas veces. Dos cambiaron de sí a no y 12 de no a sí. La proporción de respuestas afirmativas pasó del 40% al 60%, un aumento de 20 puntos porcentuales.

## Cómo se calcula el valor p exacto

Sea `b` el número de cambios de sí a no y `c` el de cambios de no a sí. Bajo la hipótesis nula de proporciones marginales iguales, ambas direcciones son igualmente probables entre los pares que cambiaron. Con `X ~ Binomial(b + c, 0.5)`, el valor p bilateral es `min(1, 2 × P(X ≤ min(b, c)))`.

Aquí cambiaron 14 pares y el recuento menor es 2, lo que da `p ≈ 0.01294`. Esto es evidencia contra la igualdad de proporciones. No demuestra que el taller causara el cambio. Si nadie cambia, la calculadora muestra los porcentajes y deja vacío el valor p.

La prueba exacta funciona incluso con pocos pares discordantes. Un programa que use una aproximación de chi cuadrado, con o sin corrección de continuidad, puede dar otro resultado. Para dos grupos independientes con resultados binarios, use la [prueba exacta de Fisher](../fishers-exact-test-calculator/). Para mediciones numéricas apareadas, considere la [prueba t apareada](../paired-t-test-calculator/).
