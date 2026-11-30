## Abrir una nube de puntos o malla PLY

Abre o suelta un archivo `.ply` para inspeccionarlo en 3D. El visor lee archivos PLY de texto ASCII y las variantes binarias little-endian y big-endian. Puedes examinar nubes de puntos obtenidas mediante escaneo y mallas poligonales exportadas por programas 3D. El archivo permanece en tu dispositivo. Prueba el ejemplo de terreno en color para explorar primero una nube de puntos.

## Inspeccionar puntos, superficies y colores

Arrastra para girar y usa la rueda del ratón o el gesto de pinza para ajustar el zoom. En una nube de puntos, ajusta **Tamaño de punto** para que se vean mejor los puntos más separados o para distinguir los que están muy juntos. El tamaño de punto cambia la vista previa en pantalla. En una malla, puedes pasar a la vista de malla alámbrica o medir la distancia entre dos puntos de la superficie.

Los archivos PLY pueden guardar un color RGB distinto para cada punto o vértice de la malla. El visor usa esos colores cuando están disponibles. La geometría PLY estándar guarda coordenadas y puede describir las caras poligonales que conectan los vértices. El visor divide los polígonos en triángulos para mostrarlos.

## Consultar recuentos y dimensiones

**Puntos** indica el número de posiciones de una nube de puntos. En una malla, **Vértices** indica cuántos vértices hay en el archivo y **Triángulos** indica cuántos triángulos se muestran. Las dimensiones totales se calculan a partir de las coordenadas del archivo. PLY no define una unidad de longitud estándar. Para interpretar los valores, usa la unidad del escáner original o la indicada en los ajustes de exportación.

Si tienes una malla guardada como STL, ábrela en el [Visor de STL](../stl-viewer/).
