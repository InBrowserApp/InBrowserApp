## Convertir un Shapefile a GeoJSON

Abre un Shapefile en ZIP o selecciona juntos los archivos asociados. El archivo `.shp` guarda la geometría y el `.dbf`, los atributos. Incluye el archivo `.prj` para que el conversor pueda reproyectar las coordenadas a WGS 84. Si el conjunto de datos incluye un archivo `.cpg` con la codificación de los atributos de texto, selecciónalo también. Sin un archivo de proyección, las coordenadas que estén dentro de los rangos de longitud y latitud se interpretan como WGS 84. Si hay varias capas, elige una, revisa la vista previa y descarga su GeoJSON.

## Convertir GeoJSON a un Shapefile en ZIP

Abre un GeoJSON con coordenadas WGS 84 en el orden longitud, latitud. Descarga el ZIP y extrae todos los archivos en la misma carpeta antes de abrir el `.shp` en un SIG. Cada capa incluye la geometría, un índice, una tabla de atributos DBF, un archivo de proyección WGS 84 y un archivo de codificación UTF-8. Si el GeoJSON combina distintos tipos de geometría, los puntos, las líneas y los polígonos se guardan en capas independientes. Las entidades de GeoJSON sin geometría se omiten.

## Qué cambia durante la conversión

Cada capa del Shapefile usa un solo tipo de geometría. El formato DBF limita los nombres de campo a 10 bytes. Los nombres largos pueden abreviarse. Los valores complejos de los atributos de GeoJSON pueden cambiar de representación u omitirse. La exportación a Shapefile usa geometría bidimensional. Conserva el archivo de origen si necesitas los nombres originales, los valores anidados o la elevación. Toda la conversión se realiza en el navegador.
