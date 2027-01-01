## Cómo encontrar la copia de seguridad de tu sesión de Firefox

Si Firefox se abre sin tus pestañas, prueba primero con **Historial → Restaurar sesión anterior**. Si tienes una copia de seguridad y quieres conservar las ventanas actuales, puedes extraer las direcciones guardadas como marcadores. La herramienta lee el archivo que elijas sin modificar tu perfil de Firefox.

En el ordenador, escribe `about:support` en Firefox y abre la carpeta del perfil. Busca en `sessionstore-backups` archivos como `recovery.jsonlz4`, `recovery.baklz4` y `previous.jsonlz4`. Con Firefox cerrado, también puedes encontrar `sessionstore.jsonlz4` en la carpeta del perfil. Copia los archivos en un lugar seguro antes de reiniciar Firefox, ya que las sesiones nuevas pueden sobrescribir las copias de seguridad.

## ¿Qué pestañas se recuperan?

Elige una de las copias o una sesión de Firefox en formato JSON sin comprimir. La vista previa muestra hasta 20 pestañas. Cada ventana guardada tiene su propia carpeta numerada, por ejemplo `Firefox 1`. Si visitaste A, B y C en una pestaña y volviste a B, solo aparece B. Dos pestañas con B generan dos marcadores.

La exportación conserva los enlaces HTTP y HTTPS en el orden de las pestañas. Omite las páginas internas, los archivos locales y las URL que incluyen credenciales de acceso. Se excluyen las pestañas y ventanas cerradas, las ventanas privadas y el resto del historial de cada pestaña. El HTML no puede restaurar sesiones iniciadas en sitios web, formularios ni grupos de pestañas.

## Cómo abrir las páginas recuperadas

Descarga `bookmarks.html`. En Firefox, abre **Administrar marcadores → Importar y respaldar → Importar marcadores…** y elige el archivo HTML. La importación añade marcadores. Si importas dos veces, se crean duplicados. Mantén en privado la copia de seguridad y el HTML, ya que los títulos y las URL pueden contener información personal.

Un archivo de `bookmarkbackups` contiene los marcadores guardados en lugar de las pestañas abiertas. Para ese archivo, usa el [convertidor de marcadores de Firefox a HTML](/es/tools/firefox-bookmarks-to-html-converter/). Para llevar los enlaces recuperados a una hoja de cálculo, procesa el HTML descargado con el [conversor de marcadores a CSV](/es/tools/bookmarks-to-csv-converter/).
