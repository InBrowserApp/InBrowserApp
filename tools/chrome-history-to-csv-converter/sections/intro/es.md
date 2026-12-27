## Cómo exportar el historial de Chrome a CSV

En Google Takeout, selecciona Chrome e incluye el historial. Descarga y extrae el archivo, luego elige el JSON del historial en la carpeta de Chrome. Suele llamarse `History.json`. El conversor busca la matriz `Browser History`, por lo que el nombre puede variar. No lee ZIP, bases de datos de perfiles de Chrome ni exportaciones de Mi Actividad de Google.

Revisa la vista previa y descarga el CSV. Cada visita ocupa una fila en el orden original; las repetidas permanecen separadas. En Excel u otra hoja de cálculo, agrupa por `hostname` para contar visitas u ordena por `visited_utc` para reconstruir una cronología. Las visitas no miden el tiempo pasado en una página.

## ¿Qué significan las columnas?

- `visited_utc` convierte `time_usec` desde microsegundos transcurridos desde la época Unix. Por ejemplo, `1704067200123456` se convierte en `2024-01-01T00:00:00.123456Z`. Importa ambas columnas como texto para conservar todos los dígitos en Excel.
- `hostname` conserva los subdominios. Para `https://docs.example.org/guide` es `docs.example.org`. Las direcciones sin host reconocible dejan la celda vacía y no cuentan entre los nombres únicos.
- `title` y `url` identifican la página. `page_transition` describe cómo Chrome registró la visita, por ejemplo `LINK` o `TYPED`. Los títulos y transiciones ausentes quedan vacíos.

## ¿Es privado el historial de navegación?

El procesamiento es local. El conversor nunca carga páginas ni iconos y omite los identificadores de cliente. El CSV UTF-8 usa comas y antepone un apóstrofo al texto que podría parecer una fórmula. Revisa las URL completas y títulos antes de compartir: pueden contener búsquedas, enlaces privados o datos de cuentas.

Para favoritos guardados usa [Marcadores a CSV](/es/tools/bookmarks-to-csv-converter/). Para filtrar filas antes de compartir, abre el resultado en el [editor CSV](/es/tools/csv-editor/).
