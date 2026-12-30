## Cómo eliminar marcadores duplicados

Exporta los marcadores como HTML desde el administrador de marcadores de Chrome, el menú Favoritos de Edge o la biblioteca de Firefox. Conserva esa exportación como copia de seguridad. Ábrela aquí para comparar URL repetidas y revisar títulos y carpetas antes de descargar un archivo nuevo.

Por defecto, se conserva la primera copia de cada carpeta. Si guardaste la misma URL dos veces en **Lectura** y una en **Trabajo**, el resultado conserva una en cada carpeta. Comparar todas las carpetas conserva una sola copia. Primera y última se refieren al orden del archivo, independientemente de la fecha de adición.

## ¿Qué URL cuentan como duplicadas?

La herramienta compara la dirección completa tras decodificar entidades HTML y quitar espacios circundantes. Distintos títulos pueden apuntar a la misma URL. Las diferencias de mayúsculas, protocolo, barras finales, parámetros de consulta o fragmentos mantienen los enlaces separados. Por ejemplo, `https://example.org/guide#setup` y `https://example.org/guide#faq` siguen siendo distintos.

Solo se admiten marcadores HTTP y HTTPS sin credenciales integradas. El archivo nuevo conserva la estructura de carpetas, el orden de enlaces, los títulos y las fechas de adición válidas. Se omiten bookmarklets, archivos locales, iconos, etiquetas, descripciones y separadores. Comprueba el número de enlaces excluidos antes de usar el resultado.

## Importar el HTML limpio

Usa la opción del navegador para importar marcadores desde HTML. La importación suele añadirlos a los existentes. Prueba en un perfil separado antes de modificar tu colección principal. La herramienta no puede editar ni borrar marcadores del navegador.

Para verlos en una hoja de cálculo, usa [Marcadores a CSV](../bookmarks-to-csv-converter/). Para convertir una lista de direcciones web en un archivo de importación, usa el [generador HTML de marcadores](../bookmarks-html-generator/).
