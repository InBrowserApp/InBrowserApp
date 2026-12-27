## Cómo decodificar una ruta

Elige **Decodificar** y pega la polilínea codificada de una respuesta de cálculo de rutas. Copia las coordenadas resultantes o comprueba la forma en el mapa sin conexión. Cada línea empieza por la latitud y después la longitud. GeoJSON usa el orden inverso. Si ya tienes una ruta GeoJSON, ábrela en el [visor de GeoJSON](../geojson-viewer/).

Por ejemplo, el [ejemplo de Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=es) con cinco decimales se decodifica en tres puntos:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Para hacer lo contrario, elige **Codificar** e introduce un par por línea. Separa los valores con una coma o usa un punto y coma con comas decimales, como en `38,5; -120,2`. Se omiten las líneas vacías. El orden de los puntos importa.

## ¿Qué precisión debo elegir?

Usa **5** para el formato estándar de polilínea codificada de Google y **6** para `polyline6` de servicios como OSRM. La cadena no guarda este ajuste. Una precisión incorrecta puede producir coordenadas válidas diez veces más pequeñas o más grandes. Comprueba un punto conocido antes de usar el resultado.

La codificación redondea las coordenadas a la precisión elegida y guarda los cambios entre puntos. La decodificación no puede recuperar las cifras perdidas al redondear. El mapa conecta los puntos sin buscar carreteras ni enviar coordenadas a un servidor de mapas.

## ¿Por qué no se decodifica una polilínea?

En una cadena JSON, una barra invertida aparece como `\\`. Analiza primero el JSON y pega el valor real con una sola barra invertida por cada par escapado. No incluyas comillas ni un valor codificado para URL. Esta herramienta admite polilíneas bidimensionales de estilo Google, no HERE Flexible Polyline.

Para una ruta GPX, añade encabezados de latitud y longitud y usa el [conversor de CSV a GPX](../csv-to-gpx-converter/).
