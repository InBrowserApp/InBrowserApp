## Combina archivos de calendario ICS

Añade uno o varios archivos `.ics` de Google Calendar, Calendario de Apple, Outlook u otra aplicación de calendario. Comprueba cuántas entradas tiene cada archivo y descarga un solo ICS combinado. Si la aplicación exportó un archivo ZIP, descomprímelo antes de seleccionar los calendarios que contiene. Prueba el ejemplo para ver cómo una versión más reciente de un evento sustituye a la de una exportación anterior.

## Cómo se tratan los eventos duplicados y las actualizaciones

La herramienta agrupa las copias según el identificador del evento (UID). Para las ocurrencias modificadas de un evento recurrente, también tiene en cuenta el identificador de la ocurrencia. Se conserva la copia que tiene el número de revisión más alto. Si las revisiones coinciden, se conserva la copia con la fecha de modificación o la marca de tiempo más reciente. Si el empate continúa, se conserva la primera copia según el orden de los archivos. Los eventos con el mismo título pueden mantenerse separados, y las ocurrencias modificadas se guardan por separado de su serie recurrente.

## Conserva las fechas y las horas del calendario

El nuevo calendario conserva las fechas de los eventos de todo el día, las reglas de repetición, las ocurrencias modificadas, los recordatorios y las definiciones de zona horaria que utilizan las entradas guardadas, cuando esas definiciones vienen incluidas en los archivos. Si dos entradas usan definiciones distintas para la misma zona horaria, quita uno de los archivos en conflicto antes de descargar. Así se mantienen las horas locales de los eventos.

## Importa el calendario combinado

Usa **Configuración → Importar y exportar** en Google Calendar o **Archivo → Importar** en Calendario de Apple. Si quieres revisar la agenda combinada antes de importarla, abre el resultado en el [Visor de archivos ICS](../ics-calendar-viewer/). La herramienta crea un archivo en tu dispositivo y conserva intactos los calendarios originales.
