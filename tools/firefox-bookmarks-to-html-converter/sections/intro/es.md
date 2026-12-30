## Dónde encontrar una copia de marcadores de Firefox

Abre `about:support` en Firefox y localiza la carpeta del perfil. Abre `bookmarkbackups` y copia un archivo `.jsonlz4` fechado antes de que desaparecieran los marcadores. También puedes usar una copia manual `.json` de la biblioteca. Un archivo de recuperación de sesión contiene pestañas y no sirve aquí.

## Importar HTML sin restaurar toda la copia

Elige la copia, comprueba la vista previa y descarga el archivo HTML. En Firefox, abre Administrar marcadores, luego Importar y respaldar e Importar marcadores. [Importar HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) añade marcadores y puede crear duplicados. [Restaurar una copia](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) sustituye los marcadores existentes.

## Qué contiene el HTML

La vista previa muestra hasta 20 marcadores. El HTML incluye los títulos y las fechas de creación válidas.

El conversor conserva los enlaces HTTP y HTTPS, el orden de las carpetas y los duplicados. Omite consultas internas y enlaces con credenciales integradas. No transfiere etiquetas, iconos ni separadores. La conversión se realiza en este navegador. Las URL pueden contener información privada, así que guarda ambos archivos de forma segura.

Usa el [conversor de marcadores a CSV](../bookmarks-to-csv-converter/) para revisar los enlaces en una hoja de cálculo. Para perfiles Chromium usa el [conversor de Chrome y Edge](../chrome-bookmarks-to-html-converter/).
