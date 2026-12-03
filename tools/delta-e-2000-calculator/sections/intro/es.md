## Compara valores Lab de referencia y medidos

Usa esta calculadora Delta E 2000 por lotes para verificar mediciones de color en pruebas de impresión, muestras de envases o tiradas de producción. Abre un CSV o pega filas de una hoja de cálculo. Cada fila compara una referencia con una muestra medida. Ambos conjuntos de valores CIELAB deben corresponder a las mismas condiciones de medición, incluidos el iluminante y el observador.

Selecciona **Probar con un ejemplo** para ver el formato. Las columnas obligatorias son `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` y `measured_b`. Si quieres asignar un nombre o identificador a la muestra, ponlo en `sample`. Las columnas pueden estar en cualquier orden.

## Revisa las muestras según tu tolerancia

CIEDE2000 combina las variaciones de luminosidad, croma y tono en un único valor de diferencia de color, ΔE00. Un valor de cero indica que las coordenadas Lab introducidas coinciden. Usa la tolerancia acordada para tu trabajo. Por ejemplo, el par de colores azules del ejemplo tiene un ΔE00 de 2,0425. Debe revisarse con una tolerancia de 2 y queda dentro del límite con una tolerancia de 2,1. La comprobación usa el resultado con toda su precisión. Las muestras cuyo valor coincide con el límite están dentro de la tolerancia.

Usa **Mostrar filas por revisar** para localizar las muestras que superan la tolerancia y las filas con datos que debes corregir. Si faltan coordenadas Lab o no se pueden leer, no se calcula la diferencia de color de esa fila.

## Descarga un informe de diferencias de color

El CSV de resultados recoge cada muestra, los valores Lab de referencia y medidos, la tolerancia, el resultado ΔE00 y el estado. El filtro cambia las filas que ves en pantalla. El CSV descargado siempre incluye el lote completo para que puedas compartirlo con un proveedor o guardarlo con el registro de mediciones. Los datos se procesan en tu navegador.

[Notas de implementación y datos de prueba de Sharma, Wu y Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
