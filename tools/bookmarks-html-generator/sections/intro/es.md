## Convierte una lista de URL en marcadores del navegador

Pega una dirección web completa por línea o abre un archivo TXT, CSV o TSV en UTF-8. En una lista simple, cada URL se usa como título del marcador. Para nombrar los enlaces y organizarlos en carpetas, copia una tabla de Excel o Google Sheets con su fila de encabezado.

### Convierte un CSV en marcadores con carpetas

Usa los nombres de columna `URL`, `Title` y `Folder` en cualquier orden. Solo `URL` es obligatorio. Separa las columnas con comas, puntos y coma o tabulaciones. En un archivo separado por comas, encierra entre comillas dobles los títulos que contengan una coma.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Esto crea una carpeta Work que contiene News y una subcarpeta Reading con la guía. Usa `/` entre nombres de carpetas, hasta 20 niveles. Deja la carpeta vacía para un marcador en el nivel superior. Las rutas iguales comparten carpeta. Las URL repetidas se conservan para que un recurso pueda aparecer en distintas carpetas.

### Importa el archivo HTML descargado

Revisa los registros omitidos antes de descargar `bookmarks.html`. Solo se aceptan URL HTTP y HTTPS completas sin credenciales integradas. La vista previa muestra hasta 50 marcadores. La descarga contiene todos los marcadores aceptados en formato Netscape Bookmarks HTML.

En Chrome o Edge para ordenador, abre el administrador de marcadores o favoritos y selecciona la opción de importar desde un archivo HTML. En Firefox, abre «Administrar marcadores», después «Importar y respaldar» e «Importar marcadores desde HTML». Volver a importar puede crear duplicados.

Para recopilar direcciones de notas, [extrae URL del texto](/es/tools/url-extractor/). Para revisar una hoja antes de importarla, abre el [editor CSV](/es/tools/csv-editor/).
