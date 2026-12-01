## Copia los encabezados originales del correo

Abre el código fuente del mensaje y copia todos los encabezados, o abre un archivo EML guardado. En Gmail, elige **Mostrar original** en el menú Más del mensaje. En Outlook, encontrarás los encabezados de Internet en los detalles del mensaje. El analizador usa la sección de encabezados y la procesa localmente en tu navegador. Consulta las instrucciones de [Gmail](https://support.google.com/mail/answer/29436?hl=en) y [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Lee la ruta de entrega SMTP

Cuando aceptan un mensaje, los servidores de correo añaden arriba un encabezado `Received`. La cronología invierte el orden de esos campos para mostrar primero el salto registrado más antiguo. Cada salto muestra el servidor de origen, el servidor receptor, el protocolo si figura en el encabezado y la hora registrada en UTC. Abre **Encabezado Received** para comparar los datos extraídos con el campo original. Consulta el [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) y el [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Interpreta los retrasos entre saltos

El retraso es la diferencia entre dos horas registradas consecutivas. En el ejemplo, el servidor de envío y el de recepción registran el mensaje con 42 segundos de diferencia. Si falta una hora, ese intervalo queda sin calcular. Si una hora registrada es anterior a la del salto previo, comprueba si los relojes de los servidores están desincronizados. Los encabezados describen la ruta registrada en esta copia del mensaje. Usa los registros de tu proveedor de correo para confirmar dónde ocurrió un retraso o si el mensaje llegó a una bandeja de entrada.
