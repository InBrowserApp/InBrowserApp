## Comparar la actividad de red antes y después de un despliegue

Compara dos exportaciones en formato HTTP Archive (HAR) para ver qué cambia al cargar la misma página o repetir la misma acción. Detecta solicitudes adicionales tras un despliegue, localiza llamadas a la API que tardan más o comprueba si un recurso nuevo ha aumentado la cantidad de datos transferidos. Ambas capturas se leen en tu navegador.

## Obtener dos archivos HAR

1. Abre las herramientas para desarrolladores de tu navegador y ve al panel **Red**. Borra la lista de solicitudes y vuelve a cargar la página o repite la acción que quieres medir.
2. Exporta el registro de red como archivo HAR. En Chrome, usa **Exportar HAR (limpio)**.
3. Repite la captura después del cambio con la misma configuración de caché y de limitación de red. Carga la captura original en **Antes** y la nueva en **Después**.

## Interpretar la comparación

Las solicitudes se emparejan por método HTTP y URL completa, incluida la cadena de consulta. Si aparece varias veces la misma solicitud, se empareja la primera aparición con la primera de la otra captura, la segunda con la segunda, y así sucesivamente. Si cambia el nombre de archivo de un recurso o su cadena de consulta, la solicitud nueva aparece como añadida y la anterior como eliminada.

Cada fila muestra la duración, el tamaño transferido de la respuesta y el estado HTTP antes y después. Si la duración pasa de 120 ms a 340 ms, verás +220 ms. Ordena por **Mayor aumento de duración** para ver primero las solicitudes que más se han ralentizado o por **Mayor aumento del tamaño transferido** para localizar las respuestas cuyo volumen ha crecido más. El tamaño transferido se toma del valor registrado cuando está disponible. En caso contrario, se suman los tamaños registrados de los encabezados y del cuerpo de la respuesta. Un guion indica que el valor no está disponible o que la solicitud no aparece en la captura.

Las solicitudes pueden solaparse. Compara capturas del mismo flujo y repite la medición si la caché, las condiciones de red o el tráfico en segundo plano podrían explicar una diferencia.
