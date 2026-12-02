## Exportar una tabla de atributos de GeoJSON a CSV

Abre un archivo `.geojson` o `.json`, o pega un objeto GeoJSON Feature o FeatureCollection. Revisa la vista previa de la tabla y descarga un CSV en UTF-8 con una fila por entidad. El conversor usa las claves de `properties` como columnas. Para exportar la geometría o los identificadores definidos a nivel de entidad, incluye también esos datos en `properties`.

## Conservar las columnas y los valores de todas las entidades

El conversor crea una columna para cada propiedad, aunque solo aparezca en algunas entidades. Los valores ausentes y los valores null se convierten en celdas vacías. Las matrices y los objetos se guardan como texto JSON en una sola celda. Los textos con comas, comillas o saltos de línea se escriben entre comillas para que el CSV pueda abrirse como tabla. Los identificadores numéricos de muchas cifras conservan todos sus dígitos en el CSV.

## Abrir el CSV en una hoja de cálculo o un SIG

Usa el CSV en Excel, LibreOffice, QGIS o un script de procesamiento de datos. En una hoja de cálculo, importa las columnas de identificadores como texto si necesitas conservar todos los dígitos. La vista previa muestra las primeras filas para facilitar la revisión. El archivo se genera en tu navegador e incluye todas las filas.

Si el nombre de una propiedad o un valor de texto parece una fórmula de hoja de cálculo, el CSV añade un apóstrofo delante de forma predeterminada. Desmarca **Tratar las fórmulas como texto** para exportar el texto original.
