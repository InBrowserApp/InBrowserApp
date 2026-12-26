## Generar clases Java desde una respuesta de API

Pega un objeto o matriz JSON, o abre un archivo UTF-8. Define el nombre de la clase pública y copia el código o descarga el archivo `.java` correspondiente. El procesamiento permanece en tu navegador. El código incluye nombres de propiedades y tipos inferidos, así que revísalos antes de compartirlo.

Por ejemplo, `{"user_id":42,"active":true}` produce los campos públicos `Long userId` y `Boolean active`. La anotación de Jackson `@JsonProperty("user_id")` asigna la clave original al campo Java. Los objetos anidados se convierten en clases estáticas en el mismo archivo.

## Leer JSON con Jackson

Añade Jackson Databind 2.x a tu proyecto. Con el nombre de clase predeterminado y una cadena llamada `json`, usa esto dentro de un método que gestione `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Una matriz de nivel superior genera una subclase de `ArrayList`. Para `[{"id":1,"name":"Ada"},{"id":2}]`, ambos registros contribuyen a la clase de elementos. El `name` del segundo elemento es null. Los campos ausentes y valores null explícitos pueden tener el mismo valor Java.

## Revisar los tipos inferidos

Las cadenas siguen siendo cadenas, incluidas fechas e identificadores con ceros iniciales. Los enteros usan `Long` o `BigInteger` y los decimales `BigDecimal`. Las matrices vacías, campos solo con null y tipos mixtos pueden necesitar `JsonNode`. Compruébalos con la documentación de tu API. No se admiten nombres de propiedad vacíos.

Una muestra no demuestra qué campos son obligatorios. Usa el [generador de JSON Schema](../json-schema-generator/) para describir la estructura por separado o [genera tipos TypeScript](../json-to-typescript-zod/) para un cliente web.
