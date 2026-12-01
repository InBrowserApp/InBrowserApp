## Cómo simplificar un archivo GeoJSON

Abre un archivo GeoJSON con coordenadas de longitud y latitud en WGS 84. Indica el porcentaje de vértices que quieres conservar y aplica la simplificación. Alterna entre Original y Simplificado en el mapa, compara el número de vértices y el tamaño del archivo, y descarga el GeoJSON resultante. Simplificar las líneas y los contornos de los polígonos puede agilizar la carga del archivo en un mapa web.

## Qué significa el porcentaje

El porcentaje se aplica a los vértices que se pueden eliminar. Por ejemplo, al indicar el 35 % se conserva aproximadamente el 35 % de esos vértices. Los extremos de línea y las uniones que deben mantenerse pueden hacer que el porcentaje total sea mayor. Los límites compartidos que coinciden se simplifican juntos. El proceso intenta conservar todas las entidades poligonales, aunque los huecos pequeños y las partes de entidades multiparte pueden perder detalle.

## Qué conserva el GeoJSON simplificado

La herramienta conserva los identificadores y atributos de las entidades y las coordenadas de los puntos. Las líneas y los polígonos simplificados usan longitud y latitud. Usa el archivo original si necesitas conservar la elevación de estas geometrías. Antes de usar un porcentaje bajo, revisa el resultado a la escala a la que piensas mostrarlo. El archivo original, la vista previa del mapa y el procesamiento se quedan en el navegador.
