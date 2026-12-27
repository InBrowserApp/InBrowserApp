## Convertir parámetros de URL a JSON

Pega una cadena de consulta, un cuerpo de formulario codificado como `application/x-www-form-urlencoded` o una URL HTTP o HTTPS completa. El resultado se actualiza mientras escribes. Solo se convierte la consulta. Se omiten la dirección de la página y cualquier fragmento después de `#`. La conversión ocurre en el navegador sin abrir la URL ni subir los datos.

Por ejemplo, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` se convierte en `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Esto sirve para reproducir una solicitud a una API o comprobar un filtro que admite varios valores.

- El signo más representa un espacio. Usa `%2B` para un signo más literal, `%26` para un ampersand dentro de un valor y `%23` para una almohadilla. Los valores se decodifican una vez con UTF-8.
- Una clave sin valor, como `flag` o `flag=`, produce una cadena vacía. Los números y booleanos siguen siendo texto, por lo que los ID como `007` conservan los ceros iniciales.
- Las claves repetidas forman matrices en el orden de sus valores. Los corchetes y puntos forman parte de la clave. Por ejemplo, `item[]=a&item[]=b` produce `{"item[]":["a","b"]}`.

## Convertir JSON de nuevo a una cadena de consulta

Usa «Invertir» para colocar el resultado en el campo de entrada, o cambia la dirección antes de pegar JSON. Introduce un objeto plano como `{"active":true,"id":[7,8]}`. El resultado es `active=true&id=7&id=8` sin signo de interrogación inicial. Usa el [constructor de URL](../url-parser-builder/) para combinarlo con la dirección de una página.

Las matrices se convierten en parámetros repetidos. Los objetos anidados, los valores nulos y las matrices vacías no tienen una representación estándar única en formularios. Elige el formato que espera tu API antes de convertirlos. Para una cadena JSON incrustada en un parámetro, usa el [codificador de componentes de URL](../url-component-encoder-decoder/).

## ¿Qué cambia en una conversión de ida y vuelta?

Un valor único se convierte en cadena aunque inicialmente fuera un número o una matriz de un elemento. Los valores con la misma clave se agrupan y los espacios se escriben como `+`. La escritura y el orden de los parámetros pueden cambiar. Conserva la URL original si un servicio requiere una coincidencia exacta, por ejemplo en un enlace de descarga firmado.
