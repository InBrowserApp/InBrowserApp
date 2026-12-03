## Convertir una carpeta PST de Outlook a MBOX

Elige o arrastra un archivo de datos de Outlook (`.pst`), selecciona una carpeta de correo, como Bandeja de entrada o Elementos enviados, y haz clic en **Exportar a MBOX**. Descarga el archivo `.mbox` cuando esté listo. Cada MBOX contiene los mensajes de la carpeta seleccionada. Para migrar una subcarpeta, selecciónala y vuelve a exportar. Puedes empezar por una carpeta pequeña y comprobarla en tu nueva aplicación de correo antes de migrar el resto.

Si todavía necesitas crear un PST, abre Outlook clásico para Windows y elige **Archivo → Abrir y exportar → Importar o exportar → Exportar a un archivo → Archivo de datos de Outlook (.pst)**. Selecciona la carpeta que quieras guardar. Marca la opción para incluir subcarpetas si luego quieres exportarlas por separado. Si ya tienes una copia de seguridad en PST, ábrela aquí directamente.

## Importar el MBOX en Apple Mail o Thunderbird

- **Apple Mail en Mac:** En Mail, elige **Archivo → Importar buzones**, selecciona **Archivos en formato mbox** y abre el archivo descargado. Encontrarás los mensajes en **Importación**, en la barra lateral. Desde ahí puedes moverlos al buzón que prefieras.
- **Thunderbird:** Instala el [complemento ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). En **Carpetas locales**, haz clic con el botón derecho en la carpeta de destino y elige la opción para importar un archivo MBOX en el menú del complemento.

También puedes abrir el resultado en el [Visor MBOX](../mbox-viewer/) para comprobar los mensajes antes de importarlos. Si necesitas un archivo por correo, usa el [Convertidor de MBOX a EML](../mbox-to-eml-converter/).

## Qué se conserva al exportar el correo

MBOX reúne varios mensajes en un solo archivo. El convertidor reconstruye cada correo a partir del PST e incluye las fechas guardadas cuando están disponibles, el texto sin formato y el HTML que se pueden leer y los archivos adjuntos guardados con el mensaje. Los contactos, los eventos del calendario y las tareas permanecen en el PST. Las categorías y las reglas se quedan en Outlook. Las marcas de tiempo guardadas se exportan en UTC. Los elementos de Outlook incrustados y los mensajes cuyo cuerpo solo esté disponible en RTF pueden quedar incompletos. Si el convertidor avisa de que falta contenido, compara la carpeta exportada con la original antes de usarla como copia de seguridad.

El navegador lee el PST y crea el MBOX en tu dispositivo. Puedes convertir un archivo guardado sin iniciar sesión ni instalar Outlook. Si el PST tiene mucho contenido, empieza por una carpeta pequeña. Si tienes un archivo de caché OST, primero exporta un PST desde Outlook.
