## Abrir una nube de puntos LAS o LAZ

Abre un archivo `.las` o `.laz` de un levantamiento LiDAR, un vuelo con dron o un escaneo 3D. LAZ es el formato comprimido de LAS. El número de puntos originales aparece antes de iniciar el muestreo. Usa el terreno de ejemplo para probar ambos métodos con la misma nube.

## Cómo elegir un método para reducir el número de puntos

**Conservar uno de cada N puntos** toma muestras en el orden en que los puntos están guardados. El valor 4 conserva el primer punto y luego uno cada cuatro. Usa este método para reducir el número de puntos de forma predecible y preparar una nube más pequeña para su análisis o visualización.

**Conservar un punto por vóxel** agrupa los puntos en una cuadrícula tridimensional. Se conserva el primer punto original de cada cubo ocupado. Un tamaño de vóxel mayor elimina más puntos en zonas densas. Introduce el tamaño en las unidades de coordenadas del archivo. Por ejemplo, un tamaño de 1 representa un cubo de un metro de lado si las coordenadas de origen están en metros.

## Exportar la nube de puntos reducida como LAS

Compara el número de puntos conservados y eliminados y descarga el resultado como un archivo `.las` sin comprimir. El archivo mantiene las coordenadas originales, la clasificación, la intensidad, el color disponible y los atributos adicionales de los puntos seleccionados. Conserva el sistema de referencia de coordenadas de origen cuando está disponible y recalcula el número de puntos y la extensión. El LAS resultante puede ocupar más que el LAZ comprimido de origen.

## Archivos LAS y LAZ compatibles

La herramienta admite LAS 1.0 a 1.4 con formatos de punto 0–3 y 6–8. Los formatos de punto con datos de forma de onda requieren un flujo de trabajo compatible con esos datos. Si tu archivo usa el modo de compatibilidad de LASzip, expórtalo primero en su formato de punto LAS nativo. El muestreo se realiza en tu dispositivo. Las nubes grandes tardan más en procesarse. Puedes cancelar la operación y cambiar los ajustes de muestreo en cualquier momento.
