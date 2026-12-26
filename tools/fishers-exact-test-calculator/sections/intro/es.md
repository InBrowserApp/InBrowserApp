## Cuándo usar la prueba exacta de Fisher

Usa esta prueba para comparar dos grupos independientes cuando cada observación tiene uno de dos resultados. Funciona con frecuencias pequeñas, incluidas las celdas con cero, donde la [aproximación de chi-cuadrado](../chi-square-test-calculator/) puede ser poco fiable. Cuenta cada observación una sola vez. Las respuestas emparejadas de las mismas personas antes y después de un cambio requieren un método para datos emparejados, como la prueba de McNemar.

## Cómo introducir una tabla de contingencia 2×2

Supongamos que 1 de 10 clientes del grupo A renovó una suscripción, frente a 11 de 14 del grupo B. Introduce las renovaciones en **Sí** y las no renovaciones en **No**. Pega estas dos filas en cualquier celda o carga el ejemplo.

```text
1   9
11  3
```

La razón de momios muestral es `(1 × 3) / (9 × 11)`, aproximadamente **0,0303**. Compara momios, no los porcentajes de renovación. Un numerador igual a cero da 0 y un denominador igual a cero da ∞. No se añade ninguna corrección. Un programa que informe una estimación condicional de la razón de momios puede dar otro resultado.

## Cómo interpretar los valores p

Con los totales de filas y columnas fijos, el número de renovaciones en A sigue una distribución hipergeométrica bajo la hipótesis de independencia. El valor p bilateral suma las probabilidades de todas las tablas tan probables como la observada o menos probables. Aquí **p ≈ 0,00275946**. Esto indica una asociación, pero no muestra qué causó la diferencia.

Usa una prueba unilateral solo si elegiste la dirección antes de ver los datos. Para momios menores en A, cuenta las tablas con como máximo una renovación en A; para momios mayores, las que tienen al menos una. Ambas colas incluyen la tabla observada. Para experimentos más grandes que busquen medir el aumento de conversión, prueba la [calculadora de pruebas A/B](../ab-test-significance-calculator/).
