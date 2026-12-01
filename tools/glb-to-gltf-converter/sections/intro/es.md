## Convertir un GLB en archivos glTF separados

Abre un modelo glTF 2.0 binario con extensión `.glb` o prueba el ejemplo con textura. Pulsa **Descargar ZIP de glTF** para guardar el archivo `.gltf` legible, el búfer `.bin` si lo hay y las imágenes de las texturas extraídas. Descomprime el paquete antes de abrir el glTF en un editor o visor. Mantén juntos los archivos y la carpeta de texturas para que el modelo encuentre sus recursos.

El glTF con archivos separados es útil para examinar el JSON de la escena, sustituir una textura o editar y controlar las versiones de cada recurso. La conversión conserva la escena original, los materiales, las animaciones y las referencias a extensiones. La geometría binaria y los datos de malla comprimidos mantienen su formato original. El proceso se realiza en tu navegador.

## Extraer imágenes de textura por separado

La sección **Texturas extraídas** muestra las imágenes contenidas en el GLB. Pulsa **Descargar** junto a una imagen para guardarla por separado. La herramienta conserva los bytes y la codificación originales de la imagen, tanto en formatos habituales como PNG y JPEG como en formatos admitidos por extensiones, como WebP o KTX2. Puedes descargar una imagen KTX2 para abrirla en un editor compatible aunque el navegador no pueda mostrar una miniatura.

Las texturas referenciadas como archivos externos aparecen en una lista aparte. Conserva esos archivos en sus rutas relativas originales junto al glTF exportado. Un modelo también puede usar solo colores de materiales y carecer de imágenes.

## Abrir el glTF exportado y los archivos asociados

Abre el archivo `.gltf` junto con su `.bin` y sus texturas en el [Visor de GLB / glTF](../gltf-viewer/), o selecciona la carpeta descomprimida si contiene texturas en subcarpetas. Por ejemplo, un GLB con geometría integrada y una textura PNG se convierte en un documento glTF, un búfer binario de geometría y un archivo de textura. Usa el [Conversor de glTF a GLB](../gltf-to-glb-converter/) para reunir los archivos separados en un solo GLB. [Formato de archivo glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
