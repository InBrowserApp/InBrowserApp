## Cómo exportar marcadores del navegador a una hoja de cálculo

En Chrome, abre el Administrador de marcadores y elige **Exportar marcadores** en su menú. En Edge, abre Favoritos y elige **Exportar favoritos**. En Firefox, abre la biblioteca de marcadores y usa **Importar y respaldar** para exportarlos a HTML. Elige HTML, no una copia de seguridad JSON de Firefox.

Suelta aquí el archivo HTML en UTF-8, revisa la vista previa y descarga el CSV. Ábrelo en Excel, Numbers o Google Sheets para ordenar por carpeta o buscar URL repetidas. El conversor lee el archivo localmente sin visitar páginas guardadas ni cargar iconos. El CSV puede contener enlaces privados: revísalo antes de compartirlo.

## Qué contiene el CSV

Cada marcador web ocupa una fila en el orden original. Las cabeceras son `URL`, `Title`, `Folder` y `AddedUTC`. Por ejemplo, un marcador en una carpeta Estándares dentro de Trabajo tiene la ruta `Trabajo/Estándares`. Los enlaces del nivel superior tienen la carpeta vacía. Las direcciones repetidas permanecen en el archivo aunque coincidan los títulos.

Dentro de un nombre de carpeta, `/` se sustituye por `~1` y `~` por `~0`. El generador de marcadores usa la columna adicional `FolderEncoding` para restaurar estos caracteres.

El conversor lee `ADD_DATE` como segundos Unix y escribe una fecha y hora UTC cuando está disponible. Las fechas ausentes quedan vacías. Los títulos y rutas que podrían iniciar fórmulas reciben un apóstrofo inicial.

## ¿Qué entradas se omiten?

El conversor acepta enlaces HTTP y HTTPS sin credenciales incrustadas. Omite bookmarklets, archivos locales y páginas de configuración del navegador. Las carpetas vacías y los separadores no crean filas. El límite es de 20 MiB. Las exportaciones grandes con rutas largas repetidas también pueden superar el límite de salida.

Para reconstruir un archivo de importación tras editar la hoja, usa el [generador HTML de marcadores](/es/tools/bookmarks-html-generator/). Para extraer enlaces de una página web normal, usa el [extractor de enlaces HTML](/es/tools/html-link-extractor/).
