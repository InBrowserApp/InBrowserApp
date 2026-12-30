## Encontrar una copia de marcadores de Firefox

Si conservas el perfil de Firefox, abre `about:support` y la carpeta del perfil. Busca en `bookmarkbackups` un archivo como `bookmarks-2026-04-15_120_example.jsonlz4` y cópialo antes de empezar. También sirve una copia manual `.json`. Un archivo de sesión como `recovery.jsonlz4` contiene pestañas y no sirve aquí.

## Convertir e importar

Selecciona o arrastra la copia, comprueba el número y la vista previa y descarga el HTML. La vista previa muestra hasta 20 enlaces; se incluyen todos los enlaces compatibles, duplicados y jerarquía de carpetas.

En Firefox, abre **Administrar marcadores → Importar y respaldar → Importar marcadores desde HTML**. [Importar HTML](https://support.mozilla.org/es/kb/import-bookmarks-html-file) añade marcadores; [Restaurar](https://support.mozilla.org/es/kb/restore-bookmarks-from-backup-or-move-them) reemplaza la colección actual. Importar dos veces puede crear duplicados. También puedes importar el HTML en Chrome o Edge.

## Contenido y privacidad

Se conservan el orden de carpetas, los títulos, las direcciones HTTP y HTTPS y las fechas de creación válidas. Se omiten separadores, búsquedas internas, otros esquemas de URL y enlaces con credenciales incrustadas, así como etiquetas, palabras clave e iconos. El archivo se procesa localmente. Mantén ambos archivos privados: las direcciones pueden contener datos personales o tokens de acceso.

Para una hoja de cálculo, usa [Marcadores a CSV](../bookmarks-to-csv-converter/) con el HTML descargado. Para archivos de perfil Chromium `Bookmarks` o `Bookmarks.bak`, usa [Marcadores de Chrome a HTML](../chrome-bookmarks-to-html-converter/).
