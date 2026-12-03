## Comprueba una carpeta DCP antes de entregarla o cargarla en el servidor de cine

Selecciona **Elegir carpeta DCP** y elige la carpeta que contiene `ASSETMAP` o `ASSETMAP.xml`. El comprobador usa el AssetMap para vincular los identificadores de los recursos con sus rutas, lee las listas de empaquetado (PKL) y las listas de reproducción de composición (CPL), y señala los archivos que faltan o cuyos tamaños no coinciden. Tanto el XML como los tamaños de archivo se leen en tu dispositivo.

Abre una composición de la lista para ver el título del programa, la duración, el número de rollos y los idiomas de audio indicados en el CPL. La duración se calcula a partir de la frecuencia de edición y la duración reproducible de cada rollo. Si la lista no indica los idiomas de audio, el comprobador los muestra como «Sin especificar».

## Cómo consultar un CPL en XML por separado

Selecciona **Abrir CPL en XML** si solo te han enviado la lista de reproducción de composición o si únicamente necesitas consultar los datos del programa. Abre la carpeta DCP completa para seguir las referencias a recursos y comparar los tamaños de los archivos. Se admiten manifiestos SMPTE e Interop.

## ¿Por qué pueden faltar recursos en un DCP suplementario?

Un archivo de versión (VF) puede hacer referencia a recursos de imagen, sonido o subtítulos de su versión original (OV). Si te han enviado un VF, confirma qué OV requiere y asegúrate de contar con ambos para cargarlos en el servidor de cine. Si la entrega debía ser autónoma, indica al remitente la ruta o el identificador del recurso que falta para que pueda reenviar el archivo.

La comprobación de la carpeta abarca las referencias de los manifiestos, la presencia de los archivos y los tamaños disponibles. Para validar las sumas de verificación (hashes) y las claves KDM, o comprobar la compatibilidad de reproducción, usa un verificador DCP completo o realiza una prueba de carga en el servidor de cine.
