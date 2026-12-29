## Cómo exportar el historial del navegador a CSV

Usa una copia de tu propio perfil de navegador de escritorio. Busca primero la carpeta del perfil y cierra completamente ese navegador antes de copiar la base. De lo contrario, las visitas recientes pueden permanecer en un registro separado de escritura anticipada. Abre de nuevo esta herramienta y elige la copia.

- **Chrome o Edge** — Busca la ruta del perfil en `chrome://version` o `edge://version`. Copia de esa carpeta el archivo llamado `History` sin extensión.
- **Firefox** — Abre `about:support` y busca la carpeta del perfil. Copia `places.sqlite`. Solo se exportan visitas, no marcadores.

Para un JSON de Google Takeout, usa [Historial de Chrome a CSV](../chrome-history-to-csv-converter/). Para marcadores exportados en HTML, usa [Marcadores a CSV](../bookmarks-to-csv-converter/).

## ¿Qué representa cada fila?

Cada visita registrada ocupa una fila, con las más recientes primero. Dos visitas a la misma página producen dos filas. El título procede del registro de la página y puede haber cambiado desde la visita. La visita indica cuándo se abrió la página, no cuánto tiempo permaneciste en ella.

El conversor tiene en cuenta las fechas de origen diferentes de Chromium y Firefox. Por ejemplo, `visited_utc` puede mostrar `2024-01-01T00:00:00.123456Z`. Importa esa columna como texto en Excel para conservar las seis cifras decimales. Agrupa por `hostname` para contar visitas por host.

## Antes de compartir el CSV

La base permanece en este navegador. El CSV incluye direcciones completas que pueden contener búsquedas, enlaces privados o datos de cuenta. Revisa las columnas `url` y `title` en el [editor CSV](../csv-editor/) antes de compartir. El texto que pueda interpretarse como fórmula recibe un apóstrofo inicial.
