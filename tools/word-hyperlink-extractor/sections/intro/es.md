## Cómo extraer hipervínculos de Word

Elige un archivo `.docx` sin cifrar de hasta 32 MiB. Busca un dominio, una frase o una parte del documento. Copia un destino, todos los destinos coincidentes en líneas separadas o descarga las filas coincidentes en CSV. El original no cambia.

Por ejemplo, un contrato puede mostrar **Ver condiciones** aunque el destino sea `https://example.org/terms`. Busca `example.org` para revisar cada referencia antes de publicar. Los enlaces repetidos permanecen separados para localizar cada aparición.

## Encontrar un enlace en Word

La parte del documento es el nombre interno del archivo. El texto principal suele estar en `word/document.xml`. Un encabezado como `word/header1.xml` se lee una vez aunque aparezca en varias páginas. Los párrafos se numeran desde 1 en cada parte e incluyen párrafos vacíos y celdas de tablas. Describen la estructura guardada, no los números de página impresos.

## ¿Qué enlaces se incluyen?

El extractor lee hipervínculos estándar de Word en texto principal, tablas, encabezados, pies de página, notas al pie y notas al final. Un destino como `#Appendix` apunta a un marcador del mismo documento. Los enlaces de correo conservan `mailto:` y las rutas relativas siguen siendo relativas.

Se excluyen URL en texto sin formato, códigos de campo, enlaces unidos directamente a imágenes o formas y texto eliminado. Para direcciones visibles, pega el texto en el [extractor de URL](/es/tools/url-extractor/). Para notas de revisión, usa el [extractor de comentarios de Word](/es/tools/word-comment-extractor/).

El navegador no visita ni valida los destinos. Revísalos antes de usarlos. La exportación CSV puede añadir apóstrofos para impedir la ejecución de fórmulas en hojas de cálculo. Copia un destino directamente para conservar su texto original.
