## Generar estructuras Swift desde JSON

Pega un objeto o matriz JSON, o abre un archivo UTF-8. Define el nombre del tipo raíz y copia el código en Xcode o descarga el archivo `.swift`. El generador funciona en tu navegador. Incluye las claves JSON en el código, así que revísalas antes de compartirlo.

Para `{"user_id":42,"active":true}`, la estructura generada contiene `let userId: Int64` y `let active: Bool`. Una enumeración `CodingKeys` asigna `userId` a `"user_id"`. Usa la estrategia predeterminada de decodificación de claves para aplicar estas correspondencias a las claves originales.

## Decodificar una respuesta de API

Con el nombre predeterminado y el JSON en un valor `Data` de Foundation llamado `data`, decodifícalo en una función que pueda lanzar errores.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Para `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` es un alias de tipo para una matriz. El segundo registro no tiene nombre, por lo que la estructura del elemento usa `let name: String?`. Tanto una clave ausente como un `null` explícito se decodifican como `nil`. Al volver a codificar el modelo se pueden omitir esas claves.

## Revisar los tipos inferidos

Una muestra no puede demostrar que un campo esté siempre presente. Las fechas siguen siendo cadenas. Los enteros con signo de 64 bits usan `Int64`. Los números decimales pueden redondearse al decodificarse como `Double`. Comprueba los importes y los identificadores grandes con el contrato de la API. Las matrices vacías, los valores mixtos y los campos que solo contienen null pueden usar el tipo `JSONValue` incluido. Los números muy grandes pueden superar los límites del decodificador.

Usa el [generador de esquemas JSON](../json-schema-generator/) para describir la respuesta por separado o [genera clases de datos Kotlin](../json-to-kotlin/) para un cliente Android.
