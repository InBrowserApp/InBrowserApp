## Cuándo usar la prueba de Kruskal–Wallis

Esta prueba de rangos compara grupos independientes según una variable ordenada, como las puntuaciones de satisfacción de clientes de tres tiendas o los tiempos de espera en varias clínicas. Sirve para valoraciones ordinales y mediciones asimétricas. Cada observación debe ser independiente. Para mediciones repetidas de las mismas personas en tres o más condiciones, considera la prueba de Friedman.

Pega un grupo por columna desde una hoja de cálculo. Elimina los encabezados y usa el separador decimal de tu idioma. Los grupos pueden tener tamaños distintos. Deja las celdas ausentes vacías mediante tabulaciones para que los valores posteriores permanezcan en la columna correcta. Los espacios separan valores, pero no indican una celda ausente. La calculadora requiere al menos dos observaciones por columna y funciona en el navegador.

## Ejemplo con valores empatados

Carga el ejemplo para comparar tres grupos de cinco valoraciones. El primero contiene 1, 2, 2, 3 y 4. Al reunir los 15 valores, los dos 2 ocupan los rangos 2 y 3, por lo que cada uno recibe el rango 2,5. Los rangos medios de los tres grupos son 3,4, 8,1 y 12,5.

El estadístico corregido por empates es H ≈ 10,5051 con 2 grados de libertad. El valor p aproximado es 0,00523. Con un nivel de significación del 5 %, esto aporta evidencia contra la hipótesis nula de que todos los grupos tienen la misma distribución. Un rango medio mayor indica una tendencia hacia valores más altos.

## Cómo interpretar H y el valor p

H mide cuánto se aleja el rango medio de cada grupo del rango medio global, ponderado por el tamaño del grupo. La calculadora corrige los empates y usa la cola superior de una distribución chi cuadrado con un grado de libertad menos que el número de grupos. Si todos los valores son iguales, no hay variación de rangos que contrastar.

- La aproximación puede ser poco fiable si algún grupo tiene menos de cinco observaciones o hay muchos empates. Para muestras pequeñas, considera una prueba de permutación.
- Un valor p bajo no indica qué pares difieren. Para comparaciones posteriores, considera la prueba de Dunn con un ajuste por comparaciones múltiples, como el método de Holm.
- Una diferencia de rangos puede reflejar diferencias de dispersión o forma. Interprétala como un desplazamiento de las medianas solo si las distribuciones tienen formas y dispersiones similares. Un valor p alto no demuestra igualdad.

Para dos grupos independientes, la [prueba U de Mann–Whitney](../mann-whitney-u-test-calculator/) permite compararlos. Para comparar medias bajo los supuestos habituales de normalidad e igualdad de varianzas, usa el [ANOVA de un factor](../one-way-anova-calculator/).
