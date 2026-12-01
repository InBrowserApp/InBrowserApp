## Convertir STL u OBJ a GLB

Elige un STL u OBJ o prueba uno de los modelos de ejemplo. Para un OBJ con texturas, selecciona a la vez el OBJ, su biblioteca de materiales MTL y las texturas en PNG, JPEG o WebP. El conversor crea un solo archivo glTF 2.0 binario con la malla, los materiales compatibles y las imágenes incorporados. Gira el modelo en la vista previa para revisar el resultado y pulsa **Descargar GLB**. Toda la conversión se realiza en tu dispositivo.

Usa GLB si quieres un solo archivo para un sitio web, una presentación o un visor 3D. STL suele contener triángulos para la impresión 3D. OBJ también puede incluir grupos con nombre, coordenadas de textura y referencias a materiales. Estos datos se conservan cuando están disponibles los archivos asociados.

## Incluir los materiales y las texturas del OBJ

Conserva los nombres de archivo originales a los que hacen referencia el OBJ y el MTL. Usa **Abrir carpeta** si las texturas están en subcarpetas o si varias tienen el mismo nombre de archivo. Si ya abriste el OBJ, pulsa **Añadir materiales y texturas** para incorporar el MTL y las imágenes correspondientes. Si falta algún archivo asociado, el OBJ se convierte con los materiales encontrados.

El conversor conserva los colores difusos, la opacidad y las texturas de color base compatibles. Las propiedades complejas de sombreadores antiguos pueden verse de otra forma en visores glTF. Prueba el OBJ con textura de ejemplo para ver cómo el modelo, el archivo de materiales y la imagen se reúnen en un solo GLB.

## Ajustar el tamaño y la orientación del modelo

GLB usa metros y el eje Y hacia arriba. STL y OBJ no definen una unidad de longitud estándar para sus coordenadas. En **Unidades de origen**, elige las unidades del programa que exportó el modelo. Por ejemplo, un STL de 50 unidades de ancho dibujado en milímetros tendrá 0,05 metros de ancho en el GLB. Los valores predeterminados son milímetros y eje Z hacia arriba para STL, y metros y eje Y hacia arriba para OBJ.

Usa **Eje vertical** si el archivo original usa otro eje hacia arriba. Abre el archivo descargado en el [Visor de GLB / glTF](../gltf-viewer/) para revisarlo por separado. Si necesitas examinar o reparar una malla antes de imprimirla, usa [Reparación de mallas STL](../stl-mesh-repair/).
