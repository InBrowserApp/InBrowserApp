## Cómo eliminar parámetros de seguimiento de un enlace

Pega una dirección HTTP o HTTPS en **Enlaces para limpiar**. Para limpiar varias URL, pon una en cada línea. El resultado se actualiza al escribir y muestra el número y los nombres de los parámetros eliminados. Selecciona **Copiar resultado** para copiar la lista. La herramienta edita el texto en el navegador sin abrir los enlaces.

## ¿Qué parámetros de seguimiento se eliminan?

La herramienta elimina etiquetas de campaña comunes como `utm_source` y `utm_campaign`, identificadores de clic publicitario como `fbclid` y `gclid`, y algunos identificadores de enlaces compartidos en sitios como YouTube, Instagram, Spotify y Bilibili. Por ejemplo, `https://example.com/search?q=coffee&utm_source=newsletter#results` se convierte en `https://example.com/search?q=coffee#results`. El término de búsqueda y el fragmento siguen apuntando a los mismos resultados.

## ¿Qué se conserva en una URL limpia?

La herramienta conserva la ruta, el fragmento y la escritura, codificación y orden de los parámetros de consulta restantes. Esto incluye marcas de tiempo de YouTube y parámetros de sitios desconocidos. Las URL con campos de firma comunes como `X-Amz-Signature` o `sig` se mantienen intactas porque cambiar la consulta puede impedir el acceso. Las direcciones no compatibles y otras líneas no vacías se conservan tal como se introdujeron.
