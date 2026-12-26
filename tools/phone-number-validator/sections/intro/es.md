## Cómo comprobar un número de teléfono

Introduce un número con el signo más y el prefijo del país. Para un número nacional, selecciona el país o la región donde se asignó. Un `+` inicial tiene prioridad sobre esa selección. Para encontrar varios números en un correo o documento, usa el [extractor de números de teléfono](../phone-number-extractor/).

Por ejemplo, selecciona Reino Unido e introduce `020 7946 0958`. Aquí el cero inicial es un prefijo de marcación nacional. El mismo número se muestra como `+44 20 7946 0958` en formato internacional. Conserva los dígitos originales al introducir un número nacional. En algunos países, como Italia, el cero inicial puede formar parte del número internacional.

## ¿Qué formato debo copiar?

- **E.164** usa un signo más y hasta 15 dígitos, incluido el prefijo del país. Para el ejemplo, guarda `+442079460958` en una base de datos de contactos. Usa un campo de texto para conservar el signo más.
- **Internacional** y **Nacional** usan espacios y signos de puntuación habituales para mostrar el número. El formato nacional presupone que quien lo lee conoce la región.
- **Enlace telefónico** proporciona un URI para un sitio web o una [vCard](../vcard-generator/). Introduce `+1 202 555 0148 ext. 23` para obtener `tel:+12025550148;ext=23`. La extensión aparece separada del número base y no se incluye en E.164.

## ¿Qué significa un resultado válido?

Una longitud posible por sí sola no basta. El verificador usa las reglas de numeración de libphonenumber-js para comprobar también los dígitos. Un rango recién introducido puede faltar hasta que se actualicen esas reglas. Los códigos cortos de servicio y los números de emergencia quedan fuera de esta comprobación.

El número permanece en tu navegador. No se envía ninguna llamada ni mensaje. Una coincidencia no demuestra que alguien sea titular del número ni que este pueda recibir llamadas o mensajes de texto.
