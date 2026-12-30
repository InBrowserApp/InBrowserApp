## Convertir una copia del navegador en un archivo para importar

Si conservas una copia de un perfil antiguo de Chrome o Edge, puedes trasladar sus marcadores sin abrirlo. Elige un archivo `Bookmarks` o `Bookmarks.bak`, revisa la vista previa y descarga `bookmarks.html`. La conversión se hace en tu dispositivo.

### ¿Qué archivo elijo?

- Trabaja con una copia. En una carpeta de perfil de Chromium como `Default` o `Profile 1`, busca el archivo `Bookmarks` sin extensión. Si el navegador está abierto, consulta la ruta del perfil en `chrome://version` o `edge://version`.
- El archivo `Bookmarks.bak`, si existe, puede contener una versión anterior. Abre ambos archivos por separado para compararlos. Solo puedes recuperar enlaces que sigan en el archivo elegido.
- Puedes importar directamente una exportación HTML. Para una lista de URL o una hoja de cálculo, usa el [generador HTML de marcadores](../bookmarks-html-generator/).

### Importar el HTML

En el navegador de destino, abre el administrador de marcadores o favoritos. Elige importar desde un archivo HTML y selecciona el archivo descargado. Si lo importas dos veces, puede haber duplicados.

Se conservan la jerarquía de carpetas y el orden de los enlaces. Si un enlace está en dos carpetas, se mantienen ambas copias. Solo se incluyen enlaces HTTP y HTTPS. Se omiten entradas mal formadas, comandos del navegador, archivos locales y enlaces con usuario o contraseña incrustados. Protege el archivo porque los títulos y las URL pueden contener datos privados. Para revisarlo en una hoja de cálculo, usa el [conversor de marcadores a CSV](../bookmarks-to-csv-converter/).
