## Cómo exportar el historial de escucha de Spotify a Excel

Solicita tus datos en la configuración de privacidad de tu cuenta de Spotify. Los datos de la cuenta incluyen el historial de reproducción reciente. Para reproducciones más antiguas, solicita el historial de reproducción ampliado. Abre aquí el ZIP descargado o selecciona juntos los archivos JSON del historial. Busca nombres como `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` y `Streaming_History_Audio_2023-2024_0.json`.

Descarga el CSV y ábrelo en Excel o Google Sheets. Si todo aparece en una columna, impórtalo como UTF-8 con coma como separador. Cada reproducción ocupa una fila, incluidas las repeticiones y las de cero milisegundos. Usa una exportación a la vez para evitar contar dos veces descargas que se solapen.

## ¿Qué significa una fila?

La marca de tiempo indica cuándo terminó la reproducción en UTC. La exportación estándar tiene precisión de minutos. La duración refleja el tiempo que escuchaste, independientemente de la duración total de la canción. Por ejemplo, `90000` milisegundos equivalen a 90 segundos. Para comparar artistas, filtra la columna `type` por `track` para excluir los pódcasts. En una tabla dinámica, agrupa por `artist_or_show`, suma `ms_played` y divide entre `3600000` para obtener las horas.

## Campos vacíos y privacidad

La celda queda vacía si falta el dato o su formato no es válido. Se omiten los registros sin una hora de fin válida o un número entero no negativo de milisegundos. El CSV excluye los campos de cuenta, dirección IP, dispositivo y ubicación. Aun así, revela hábitos de escucha, así que revísalo antes de compartirlo. Un apóstrofo protege el texto que una hoja de cálculo podría interpretar como fórmula.

Para clasificaciones y totales mensuales, usa [Estadísticas de escucha de Spotify](../spotify-listening-stats/). Para guardar un libro de Excel, usa [Conversor de CSV / TSV a XLSX](../csv-to-xlsx-converter/).
