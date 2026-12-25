## Generar clases C# desde una respuesta JSON

Pega un objeto o matriz JSON, o abre un archivo JSON UTF-8. Elige el nombre de la clase raíz y copia el código o descarga `Models.cs`. La generación se realiza en el navegador. Los nombres de propiedades aparecen en el código fuente, así que revísalos antes de compartirlo.

Por ejemplo, `{"user_id":42,"isActive":true}` produce una propiedad `long` llamada `UserId` y una propiedad `bool` llamada `IsActive`. Los atributos `JsonPropertyName` conservan las claves JSON originales incluso cuando deben cambiar los nombres C#.

## Leer los datos con System.Text.Json

Añade el archivo generado a un proyecto .NET 8. Con el nombre de clase predeterminado y una cadena llamada `json`, deserialízala así:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Una matriz de nivel superior genera una clase de colección. Para `[{"id":1,"name":"Ada"},{"id":2}]`, el generador comprueba ambos registros y hace que `Name` admita valores nulos porque el segundo lo omite. Una propiedad ausente y un valor null explícito pueden convertirse en null en C#.

## Revisar los tipos inferidos

Las cadenas siguen siendo cadenas, incluidas fechas e identificadores con ceros iniciales. Los enteros habituales usan `long` y los números fraccionarios comunes usan `decimal`. Las matrices vacías, campos solo con null, valores incompatibles y números fuera de la precisión admitida pueden producir `JsonElement`. Revisa esos campos frente a la documentación de la API.

Una muestra no determina todos los campos obligatorios ni los valores futuros. Prueba más respuestas antes de confiar en el modelo. Usa el [generador de JSON Schema](../json-schema-generator/) para describir los datos por separado o [JSON a TypeScript](../json-to-typescript-zod/) para un cliente web.
