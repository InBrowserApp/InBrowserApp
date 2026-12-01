## Analiza los encabezados de caché HTTP

Copia los encabezados de respuesta de una solicitud desde la pestaña Red de las herramientas de desarrollo de tu navegador. También puedes usar la salida de `curl -I` si el servidor trata HEAD y GET de forma coherente en ese recurso. Pega un encabezado por línea. La línea de estado HTTP es opcional. Si hay varias respuestas HTTP seguidas, se analiza la última. El texto se procesa en tu navegador.

## Compara la validez en la caché del navegador y de la CDN

Con `Cache-Control: public, max-age=300, s-maxage=3600`, la respuesta se mantiene vigente durante cinco minutos en la caché del navegador. En una caché compartida, como una CDN o un proxy, dura una hora porque allí prevalece `s-maxage`. Si ninguna de estas directivas de antigüedad se aplica, el analizador calcula la diferencia entre `Expires` y `Date` cuando están disponibles.

El plazo se cuenta desde el origen de la respuesta, así que es posible que parte de él ya haya transcurrido cuando la recibes. Consulta `Age` para ver la antigüedad que indica una caché intermedia. Los encabezados describen una política de caché. Para saber si la CDN sirvió la respuesta desde la caché, consulta sus encabezados de respuesta o sus registros. El método de solicitud, el estado de la respuesta, la autorización y la configuración de la CDN también pueden influir en el almacenamiento.

## Entiende el almacenamiento y la revalidación

`no-store` indica a las cachés que no guarden la respuesta. `private` permite guardarla solo en la caché del usuario. `no-cache` exige comprobar la respuesta antes de reutilizarla. Una caché puede usar `ETag` o `Last-Modified` para efectuar esa comprobación mediante una solicitud condicional. Si el contenido sigue siendo el mismo, el servidor puede devolver `304 Not Modified`. Si `private` o `no-cache` indica campos entre comillas, las cachés que admiten esta sintaxis pueden omitir esos campos. El analizador describe la respuesta con todos los campos incluidos.

`Vary` indica qué encabezados de solicitud distinguen las variantes de una respuesta. Por ejemplo, `Vary: Accept-Encoding` distingue las respuestas según las codificaciones que acepta el cliente. Con `Vary: *`, los valores de los encabezados de una solicitud posterior no permiten seleccionar una respuesta almacenada. Más información en la [guía de caché HTTP de MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) y el [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
