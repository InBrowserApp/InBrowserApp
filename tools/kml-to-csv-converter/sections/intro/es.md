## Cómo convertir coordenadas de Google Earth a CSV

Abre un archivo KML o KMZ y revisa las primeras filas. Cada coordenada ocupa una fila. Si el archivo contiene varios tipos, elige Punto para exportar solo marcadores o Ruta para listar los vértices de un trayecto. Descarga el CSV y ábrelo en Excel u otra hoja de cálculo. Para comprobarlo visualmente, usa el [visor de KML y KMZ](../kml-viewer/).

KML indica primero la longitud. Por ejemplo, `-122.4,37.8,12` se convierte en latitud `37.8`, longitud `-122.4` y altitud `12` metros. Si falta la altitud, queda vacía. El valor se copia tal como está registrado, sin ajustarlo al terreno ni al modo de altitud.

## ¿Por qué aparece un marcador más de una vez?

Una ruta con diez vértices produce diez filas. El CSV conserva el nombre y la ruta de carpeta junto a cada coordenada. Las columnas `placemark`, `part` y `vertex` empiezan en 1 para que puedas recuperar el orden original aunque se repitan los nombres. En un polígono, el anillo 0 corresponde al exterior y los anillos 1, 2 y siguientes a los huecos. Se conserva la coordenada de cierre si existe. Las horas de los recorridos se emparejan con las coordenadas según su posición.

El CSV UTF-8 utiliza comas y nombres de columna fijos en inglés. El texto que podría iniciar una fórmula de hoja de cálculo lleva un apóstrofo delante. Las coordenadas negativas siguen siendo numéricas. Para representar las filas de nuevo, abre el CSV en el [mapa de coordenadas](../csv-excel-coordinate-map/).

## ¿Qué datos se incluyen?

La conversión se realiza en el navegador. Para KMZ, el conversor lee el documento KML principal y da preferencia a `doc.kml` en la raíz del archivo. No sigue enlaces de red. Se omiten estilos, imágenes, descripciones y atributos personalizados. Para conservar la geometría como elementos de mapa, prueba [KML a GeoJSON](../kml-geojson-converter/).

El documento KML principal puede tener hasta 8 MiB y 100.000 coordenadas. Los nombres, rutas de carpetas y horas repetidos están limitados a 8 millones de caracteres en total. Para mapas más grandes, exporta carpetas individuales desde Google Earth.
