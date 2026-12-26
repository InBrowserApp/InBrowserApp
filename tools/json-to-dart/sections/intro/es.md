## Generar modelos Dart para Flutter

Pega una respuesta de API o abre un archivo JSON UTF-8. Define el nombre del tipo raíz y copia el código en tu proyecto o descarga el archivo `.dart`. El generador se ejecuta localmente y conserva las claves JSON originales en el código. Revisa las claves antes de compartirlo.

Para `{"user_id":42,"active":true}`, la clase tiene los campos final `int userId` y `bool active`. La factoría `fromJson` lee `user_id` y `toJson` escribe la misma clave. Los objetos anidados tienen sus propias clases.

## Decodificar y codificar una respuesta

El código Dart 3 generado usa `dart:convert`. Puedes usarlo sin instalar paquetes ni ejecutar una compilación. Con el nombre predeterminado y una cadena JSON en `text`, llama a estas funciones en tu aplicación.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Para `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` es un alias de `List<ResponseItem>`. El segundo elemento no tiene nombre, por lo que `name` pasa a ser `String?`. Un campo ausente puede volver a escribirse como `null`.

## Revisar los tipos inferidos

Una muestra no determina todas las respuestas posibles de una API. Las cadenas siguen siendo cadenas, incluidas las fechas. Las listas vacías y los valores incompatibles pueden producir `Object?`. Revisa los identificadores grandes y los importes decimales, ya que la decodificación JSON puede perder precisión, especialmente en la web. Considera enviar los identificadores como cadenas.

Comprueba más ejemplos con el [formateador JSON](../json-formatter/) o describe la estructura esperada con el [generador de esquemas JSON](../json-schema-generator/).
