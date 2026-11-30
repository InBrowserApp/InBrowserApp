## Comprimir un modelo GLB en el navegador

Abre o suelta un archivo `.glb` que incluya todos sus recursos, elige qué elementos quieres comprimir y selecciona **Comprimir GLB**. Compara el tamaño original con el comprimido y descarga la versión que menos ocupa. Si los ajustes no reducen el tamaño, conserva el original. El modelo permanece en tu dispositivo.

**Comprimir geometría** aplica Meshopt a los datos de vértices e índices compatibles. Cambia la forma de almacenar los datos y conserva los valores originales, el número de triángulos, los materiales y los datos de animación. Si el archivo ya utiliza compresión de geometría, el margen para reducirlo puede ser pequeño.

## Reducir el tamaño de las texturas integradas

**Convertir texturas de color a WebP** puede reducir el tamaño de los mapas de color PNG y JPEG integrados. Baja la **Calidad de las texturas** para obtener un archivo más pequeño o fija un **Tamaño máximo de las texturas** para reducir el lado más largo sin cambiar las proporciones. En un modelo detallado, las texturas grandes suelen ocupar buena parte del archivo.

La conversión a WebP puede cambiar los detalles de la imagen. Los mapas de normales, las demás texturas de datos y las texturas de color con máscara alfa conservan su formato. Compara el resultado con la distancia y la iluminación que tengas previsto usar.

## Comprobar la compatibilidad con el visor

El resultado indica qué extensiones de compresión se añadieron. Para abrir un glTF 2.0, el visor debe admitir las extensiones que usa el archivo, como `EXT_meshopt_compression` o `EXT_texture_webp`. Abre el archivo descargado en el [Visor de GLB / glTF](/tools/gltf-viewer/) para comprobar el modelo y sus materiales antes de compartirlo.
