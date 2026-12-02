## Convertir un dibujo DWG a SVG

Pulsa **Abrir archivo DWG** o suelta un dibujo `.dwg`. Pulsa **Probar un ejemplo** para abrir un soporte con su perfil, orificios, líneas de centro y etiquetas. Revisa la vista previa y pulsa **Descargar SVG** para guardar un archivo vectorial que puedes usar en una página web, un documento o un editor de gráficos vectoriales. El dibujo original se procesa en tu dispositivo.

## Elegir las capas que quieres conservar

Usa **Capas** para incluir solo las partes que necesitas. Conserva el perfil y los orificios para una ilustración, por ejemplo, o añade las líneas de centro y las etiquetas si necesitas un dibujo anotado. El SVG exporta las capas seleccionadas como grupos vectoriales separados, cada uno con su nombre.

## Conservar la escala del dibujo

Si el DWG indica una unidad de longitud, como milímetros o pulgadas, el SVG expresa las dimensiones físicas en milímetros. En los dibujos sin unidad, el atributo `viewBox` del SVG utiliza las coordenadas del dibujo. La vista previa ajusta el dibujo al espacio disponible en pantalla y el SVG deja un pequeño margen alrededor de la geometría seleccionada.

## ¿Qué parte de un DWG puede exportar esta herramienta?

El conversor lee geometría 2D habitual del espacio modelo, como líneas, polilíneas, arcos, círculos, bloques y texto compatibles. Los textos compatibles se convierten en contornos vectoriales con las fuentes disponibles, por lo que pueden verse distintos de los originales. Si el dibujo está en una presentación del espacio papel, exporta o mueve primero la geometría que necesitas al espacio modelo en tu programa CAD. Incorpora al DWG los dibujos que estén como referencias externas antes de convertirlo. Si el DWG consiste en sólidos 3D, exporta primero un dibujo en 2D.
