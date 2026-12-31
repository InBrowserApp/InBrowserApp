## Crea un calendario de cumpleaños con tus contactos

Exporta tu agenda de contactos a un archivo **vCard (.vcf)**. Ábrelo aquí y revisa los cumpleaños ordenados por mes y día. Desmarca a las personas que quieras excluir y descarga el archivo ICS. Por cada contacto seleccionado se crea un evento de día completo que se repite cada año y no bloquea tu disponibilidad.

Por ejemplo, si Alex cumple años el 5 de marzo, el evento aparecerá el 5 de marzo de cada año. El calendario solo incluye el nombre que se muestra en la ficha del contacto y el día y el mes del cumpleaños. Se excluyen el año de nacimiento, la edad, los teléfonos, las direcciones de correo electrónico y las notas.

## ¿Qué fechas de nacimiento se reconocen?

El conversor lee el primer campo **BDAY** de cada contacto. Admite fechas como `1990-03-05` y `19900305`, así como fechas sin año, por ejemplo `--0305` o `--03-05`. Si falta el nombre para mostrar, se usan el nombre y los apellidos. Se omiten los contactos sin nombre o sin una fecha de nacimiento válida. Las fichas duplicadas se mantienen por separado.

Los eventos empiezan en el año en curso. El primer evento del 29 de febrero corresponde al primer año bisiesto a partir del año en curso y solo se repite en años bisiestos. No se traslada al 28 de febrero ni al 1 de marzo.

## Importa los cumpleaños a tu calendario

Importa el archivo descargado en Google Calendar, Calendario de Apple u Outlook. Si usas un calendario aparte para los cumpleaños, te resultará más fácil sustituir la lista después. Importar el archivo dos veces puede generar duplicados. Las notificaciones dependen de la configuración de tu calendario.

El calendario refleja los datos en el momento de la conversión. Los cambios posteriores en tus contactos no lo actualizan. Puedes revisar el archivo en el [visor de calendarios ICS](../ics-calendar-viewer/) o [combinar archivos VCF](../vcf-merger/) antes de la conversión.
