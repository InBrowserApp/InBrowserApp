## Generar clases de datos Kotlin a partir de JSON

Pega un objeto o matriz JSON, o abre un archivo UTF-8. Elige un nombre para el tipo raíz y copia el código Kotlin o descarga el archivo `.kt`. El generador funciona en tu navegador. El código incluye nombres de propiedades: revísalos antes de compartirlo.

Para `{"user_id":42,"active":true}`, el generador crea una clase de datos `@Serializable` con `val userId: Long` y `val active: Boolean`. La anotación `@SerialName("user_id")` conserva la clave JSON. Los objetos anidados obtienen sus propias clases.

## Decodificar una respuesta de API

Activa el complemento del compilador de Kotlin serialization y añade la biblioteca `kotlinx-serialization-json`. Con el nombre de tipo predeterminado y la cadena JSON en `text`, usa esta expresión en tu aplicación.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Para una matriz en el nivel raíz, `Response` es un alias de tipo para una lista. En `[{"id":1,"name":"Ada"},{"id":2}]`, el segundo registro omite el nombre, por lo que la clase de los elementos usa `val name: String? = null`. Si la clave está presente en todos los registros pero algunos valores son null, la propiedad admite null, pero no tiene valor predeterminado.

## Revisar los tipos deducidos

Una muestra no demuestra qué campos son obligatorios. Las cadenas siguen siendo cadenas, incluidas las fechas. Los enteros que caben en 64 bits con signo usan `Long`. Los valores decimales pueden usar `Double`, que puede redondearlos. Comprueba la precisión antes de usar el código para cantidades de dinero. Las matrices vacías, los tipos mixtos y los números fuera de los rangos admitidos pueden necesitar `JsonElement`.

Usa el [generador de esquemas JSON](../json-schema-generator/) para describir los datos por separado o [genera clases Java](../json-to-java/) para Jackson.
