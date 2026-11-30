## Cómo comprobar los enlaces Markdown de una carpeta

Elige el repositorio o la carpeta de documentación que contiene los archivos Markdown y los recursos enlazados. El comprobador revisa los enlaces y las imágenes de Markdown, incluidos los enlaces por referencia y los que apuntan a encabezados del mismo archivo. Abre el archivo de origen que aparece junto a cada problema para localizar el enlace y corregirlo. El comprobador lee los archivos seleccionados en tu navegador.

## Cómo funcionan las rutas relativas y los enlaces a encabezados

Un enlace como `../images/logo.png` se resuelve a partir del archivo Markdown que lo contiene. Si la ruta empieza por /, se resuelve desde la carpeta seleccionada, de acuerdo con las reglas de los enlaces a repositorios de GitHub. Si el destino es un archivo Markdown, se comprueban las anclas de los encabezados al estilo de GitHub, incluidos los sufijos de encabezados repetidos. Las URL externas se omiten. Si el destino es un archivo de otro tipo, se comprueba que exista.

## Cómo corregir enlaces Markdown rotos

Comprueba cómo están escritos los nombres de los archivos y las carpetas, incluidas las mayúsculas y minúsculas. Usa `%20` para representar un espacio en el destino del enlace. Si no se encuentra un encabezado, compara el fragmento que sigue a `#` con el encabezado del archivo Markdown de destino. Si un enlace lleva fuera de la carpeta seleccionada, elige la raíz del proyecto que contiene el destino y vuelve a comprobar los enlaces.
