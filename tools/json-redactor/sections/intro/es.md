## Cómo ocultar campos en JSON

Pega un objeto o una matriz JSON, o abre un archivo UTF-8. Elige **Buscar campos** para ver los nombres de los campos y cuántas veces aparecen. Los nombres comunes como `email`, `password` y `access_token` están preseleccionados. Busca en la lista y marca los demás campos que quieras ocultar. La búsqueda solo filtra la lista. Tu selección se aplica a todo el documento.

Revisa el **JSON protegido** antes de copiarlo o descargarlo. **Editar original** vuelve a la entrada. El procesamiento se realiza localmente en tu navegador.

## ¿Qué ocurre con los objetos y matrices anidados?

Al seleccionar `email` se sustituye cada valor con ese nombre exacto, incluso dentro de matrices. Por ejemplo, `{"user":{"email":"ada@example.com","id":42}}` se convierte en `{"user":{"email":"[REDACTED]","id":42}}`. El nombre `Email` es una opción distinta. Si un nombre aparece dos veces en el mismo objeto, se sustituyen ambos valores.

Al seleccionar `user` en el mismo ejemplo se obtiene `{"user":"[REDACTED]"}`. El objeto completo se sustituye por una sola cadena, así que los campos seleccionados en su interior no aumentan el número de sustituciones. La misma regla se aplica a las matrices. Los valores no seleccionados conservan su escritura original, incluidos los identificadores numéricos grandes.

## ¿Qué debo comprobar antes de compartir JSON?

Las sugerencias se basan en los nombres de los campos. Un dato privado aún puede aparecer en una clave, una URL, un mensaje o una cadena que contenga más JSON. Lee el resultado y comprueba los campos que usa tu aplicación. El texto de sustitución cambia el tipo de un número, objeto o matriz a cadena. Usa la copia protegida como ejemplo y conserva el original para las aplicaciones que requieran los tipos originales.
