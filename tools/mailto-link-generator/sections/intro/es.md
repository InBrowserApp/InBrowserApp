## Cómo crear un enlace de correo electrónico

Introduce una dirección como `hello@example.com`. Añade un asunto o un mensaje en texto sin formato si quieres preparar un borrador para el remitente. Separa las direcciones con comas. También puedes dejar el destinatario en blanco para crear una plantilla reutilizable.

- Pega el **enlace mailto** en el campo URL del editor de tu web, de un botón o de una firma. Por ejemplo, `mailto:hello@example.com?subject=Estado%20del%20pedido` rellena el destinatario y el asunto «Estado del pedido».
- Inserta el **código HTML** en el código fuente de la página. Elige el texto visible del enlace, por ejemplo «Consultar un pedido». Este texto no aparece en el correo.

## Espacios, caracteres especiales y saltos de línea

En una URL mailto, un espacio se convierte en `%20`, el signo más en `%2B` y un salto de línea en `%0D%0A`. Escribe el texto original una sola vez. Por ejemplo, `A & B` se convierte en `A%20%26%20B`. La versión HTML separa los campos con `&amp;` para que el navegador interprete bien la URL. Usa el [codificador y decodificador de componentes URL](/es/tools/url-component-encoder-decoder/) para revisar un valor codificado por separado.

## ¿Qué ocurre cuando alguien abre el enlace?

Una aplicación de correo configurada puede abrir un borrador editable. El remitente lo revisa y decide si lo envía. Algunas aplicaciones ignoran los campos Cc o Cco, recortan los borradores largos o requieren una aplicación de correo predeterminada. Escribe mensajes breves y prueba el enlace en los dispositivos previstos. Un enlace mailto estándar no permite adjuntar archivos.

Todos los campos son visibles en el enlace, incluso Cco. Evita incluir direcciones privadas o datos confidenciales en enlaces públicos. La herramienta admite direcciones de correo habituales en caracteres ASCII sin nombres de contacto. El [validador de correo electrónico](/es/tools/email-validator/) comprueba la estructura de una dirección, pero no puede confirmar que exista el buzón.
