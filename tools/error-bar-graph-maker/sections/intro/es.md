## Crea un gráfico con barras de error a partir de tus mediciones

Pega una tabla de una hoja de cálculo o abre un archivo CSV o TSV para representar mediciones con barras de error. Puedes aportar mediciones repetidas para calcular la media y la variabilidad de cada grupo, o introducir valores y márgenes de error que ya hayas calculado. Cada punto muestra el valor central medido o calculado. La línea con topes marca el intervalo de error.

## Prepara los datos

### Mediciones repetidas

Selecciona **Mediciones repetidas** y usa dos columnas. La primera contiene el nombre del grupo o un valor numérico de X. La segunda contiene una medición. Para representar tres mediciones del grupo A, escribe un encabezado como `Group,Measurement` y añade `A,8`, `A,10` y `A,12` en filas separadas. Estas mediciones dan una media de 10 y una desviación estándar muestral de 2.

### Valores con márgenes de error calculados

Selecciona **Valores con márgenes de error** si ya conoces el valor central y cuánto se extiende cada barra de error. Una fila como `A,10,2` sitúa el punto en 10 y los extremos en 8 y 12. Con cuatro columnas, `A,10,1,3` sitúa los extremos en 9 y 13. Introduce las distancias desde el valor central en las mismas unidades que la medición. Marca **La primera fila contiene los nombres de las columnas** si esa fila tiene encabezados.

## Elige qué representan las barras de error

Con mediciones repetidas, la **Desviación estándar muestral (SD)** describe cuánto varían las mediciones individuales en torno a su media. El **Error estándar de la media (SEM)** estima la precisión de la media cuando las mediciones son independientes. La herramienta calcula el SEM dividiendo la desviación estándar muestral por la raíz cuadrada del número de mediciones. Los grupos con una sola medición aparecen como puntos sin barra de error.

Si introduces tus propios márgenes de error, indica qué representan en **Etiqueta de las barras de error**. Por ejemplo, pueden representar la desviación estándar o un intervalo de confianza del 95 %. Indica en el informe cómo definiste el error y qué tamaño tiene la muestra para que se puedan interpretar los intervalos.

## Etiqueta los ejes, ajusta la escala y exporta el gráfico

Usa **Categorías** para grupos como controles o tratamientos. Selecciona **Valores numéricos** para que los tiempos, las dosis u otros valores mantengan sus distancias reales en el eje X. Añade los nombres y las unidades de los ejes antes de exportar. Por ejemplo, escribe Tiempo como etiqueta y min como unidad del eje X para mostrar Tiempo (min).

Pulsa **Descargar PNG** para insertar el gráfico en un informe o una presentación. Pulsa **Descargar SVG** para poder editar los marcadores, los ejes y el texto más adelante. La importación, los cálculos y la exportación se realizan en tu navegador.
