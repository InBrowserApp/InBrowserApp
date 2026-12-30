## Cómo exportar mensajes de Instagram a CSV

En el Centro de cuentas, abre **Tu información y permisos** y solicita una exportación a tu dispositivo para el perfil de Instagram que necesites. Selecciona mensajes, comprueba el intervalo de fechas y elige **JSON**. Una descarga HTML no se puede convertir aquí.

Abre el ZIP o extráelo y selecciona juntos los archivos numerados de una conversación. Busca una ruta como `messages/inbox/alex_123/message_1.json`. Incluye `message_2.json` y las partes posteriores si existen. Evita exportaciones superpuestas porque se conservan los mensajes duplicados.

## ¿Qué contiene cada fila?

Cada mensaje ocupa una fila. Por ejemplo, un `timestamp_ms` de `1704067200000` se convierte en `2024-01-01T00:00:00.000Z`. Ordena la columna UTC para leer en orden temporal. Filtra por conversación o archivo de origen para separar chats con el mismo título.

Una foto puede tener un mensaje vacío y una ruta en la columna multimedia. Los enlaces compartidos y rutas multimedia permanecen como texto. Conserva el archivo original para acceder a los archivos. Los registros sin remitente o fecha utilizables se cuentan aparte. El conversor no puede recuperar mensajes eliminados.

## Revisa la vista previa antes de compartir

Algunas exportaciones guardan bytes UTF-8 como caracteres Latin-1. Si ves `cafÃ©` en vez de `café`, activa la reparación de texto. Déjala desactivada para conservar las cadenas originales. El CSV UTF-8 entrecomilla los campos y añade un apóstrofo antes de posibles fórmulas de hoja de cálculo.

La conversión se realiza localmente. Elimina los datos privados con el [redactor de columnas CSV](../csv-column-redactor/) antes de compartir. Para comparar cuentas que sigues, usa el [comprobador de seguidores de Instagram](../instagram-followers-checker/).
