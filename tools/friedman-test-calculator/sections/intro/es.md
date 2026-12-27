## Cuándo usar la prueba de Friedman

Usa la prueba de Friedman cuando las mismas personas evalúan tres o más diseños o cuando mides los mismos elementos bajo varias condiciones. El resultado puede ser una valoración ordinal o una medición numérica. Las filas deben ser independientes entre sí. Bajo la hipótesis nula, las etiquetas de las condiciones son intercambiables dentro de cada fila.

Pega un intervalo rectangular de una hoja de cálculo. Mantén las condiciones en el mismo orden para cada persona. Elimina los encabezados y las columnas de identificadores, usa el separador decimal local y comprueba las mediciones ausentes en la fuente. El cero cuenta como medición. La calculadora funciona localmente y requiere filas completas.

## Ejemplo con valoraciones empatadas

Carga el ejemplo para comparar tres diseños evaluados por 12 personas. La primera dio puntuaciones de 2, 4 y 4. La puntuación más baja recibe el rango 1. Las puntuaciones empatadas comparten los rangos 2 y 3, por lo que cada una recibe 2,5. Tras ordenar cada fila por separado, los rangos medios son 1,125, 2,083 y 2,792.

El estadístico corregido por empates es Q ≈ 17,522 con 2 grados de libertad. El valor p aproximado es 0,000157 y W de Kendall es aproximadamente 0,730. El tercer diseño tiende a recibir valoraciones más altas. La prueba global por sí sola no indica qué pares difieren.

## Interpretar los resultados

- Q mide cuánto se apartan las sumas de rangos de la igualdad. El valor p aproximado procede de la cola superior de una distribución chi-cuadrado con un grado de libertad menos que el número de condiciones.
- W de Kendall divide Q entre el producto del número de filas y los grados de libertad. Varía de 0 para sumas de rangos iguales a 1 para un acuerdo completo en el orden. Si todos los valores están empatados en cada fila, no hay ningún orden que contrastar.
- Con pocas filas, pocas condiciones o muchos empates, comprueba la aproximación con una prueba de permutación que mezcle las etiquetas dentro de las filas. La advertencia sigue las [recomendaciones de SciPy sobre el tamaño de la muestra](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Para dos condiciones emparejadas, considera la [prueba de rangos con signo de Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Para varias comparaciones posteriores, aplica una corrección por pruebas múltiples, como el método de Holm. Para grupos independientes, usa la [prueba de Kruskal–Wallis](../kruskal-wallis-test-calculator/).
