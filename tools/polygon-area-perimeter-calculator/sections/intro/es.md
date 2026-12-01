## Calcular el área y el perímetro a partir de coordenadas

Abre un archivo GeoJSON, pega su contenido o escribe un par de latitud y longitud por línea en grados decimales. En una lista de texto, escribe primero la latitud, por ejemplo `51.503, -0.127`. En GeoJSON, el orden es longitud, latitud. Selecciona **Calcular** para ver ambas medidas. Una lista de coordenadas se cierra automáticamente uniendo el último punto con el primero.

## Cómo se miden los huecos y los conjuntos de polígonos

Los lados siguen las geodésicas más cortas sobre el elipsoide WGS 84. Los valores de elevación se omiten. Usa anillos sin autointersecciones y sitúa los huecos dentro del contorno exterior. De las dos superficies que delimita el anillo exterior de un polígono, el área corresponde a la menor, tras restar el área de los huecos. El perímetro incluye el contorno exterior y los bordes de los huecos. Si hay varios polígonos, la herramienta suma las medidas de cada uno. Las zonas que se superponen cuentan para cada polígono que las contiene.

## Previsualizar el polígono y elegir las unidades

El mapa une los vértices de entrada para mostrar una vista aproximada, incluidos los contornos que cruzan el antimeridiano, situado a 180° de longitud. El cálculo utiliza las coordenadas de origen. Elige metros cuadrados, kilómetros cuadrados, hectáreas o acres para el área, y metros, kilómetros, pies o millas para el perímetro. Los archivos y las coordenadas se quedan en tu navegador.
