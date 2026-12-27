## Exportar notas de Google Keep con Google Takeout

En Google Takeout, desmarca todos los productos, selecciona Keep y solicita una exportación ZIP. Descarga el archivo y ábrelo aquí. También puedes seleccionar archivos JSON individuales de la carpeta Keep extraída. El ZIP es la mejor opción si tus notas contienen imágenes o grabaciones de voz.

Busca por título para revisar una nota y después copia el Markdown o descarga un archivo `.md`. Descarga el ZIP para todo el lote. La búsqueda solo cambia la vista previa. Los archivos se procesan localmente en tu navegador.

## Qué contiene el Markdown

Cada nota recibe un nombre de archivo numerado para mantener separadas las notas con el mismo título. El título se convierte en un encabezado. Un elemento marcado se convierte en `- [x] Guardar` y uno sin marcar en `- [ ] Guardar`. La lista conserva el orden de la exportación JSON. Las etiquetas, las fechas disponibles en UTC y el estado fijado o archivado aparecen en los metadatos YAML.

Se incluyen las notas archivadas. Se omiten las notas de la papelera y los registros ilegibles. El conversor utiliza texto sin formato y datos de listas. No se transfieren el formato enriquecido, los recordatorios, los colaboradores ni los permisos para compartir.

## Mover los archivos a Obsidian

Extrae el ZIP descargado en una carpeta de tu bóveda. Mantén la carpeta `media` junto a los archivos Markdown para que funcionen los enlaces relativos. Las imágenes y grabaciones de audio compatibles deben estar en la misma carpeta del archivo que su nota. Un archivo JSON individual contiene referencias a los adjuntos, pero no su contenido.

Comprueba los recuentos antes de eliminar los originales. Si faltan adjuntos, búscalos en las otras partes de la exportación de Takeout. Puedes usar el [comprobador de enlaces locales de Markdown](../markdown-local-link-checker/) después de reorganizar carpetas o la [vista previa de Markdown](../markdown-previewer/) para revisar una nota.
