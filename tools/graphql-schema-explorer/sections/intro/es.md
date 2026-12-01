## Abre un esquema GraphQL

Pega un esquema en el lenguaje de definición de esquemas de GraphQL (SDL), abre un archivo de esquema o importa un resultado de introspección de GraphQL en JSON. Selecciona **Explorar esquema** para consultar los tipos y las directivas personalizadas. Puedes usar esquemas guardados aunque la API no sea accesible desde el navegador.

## Sigue un campo hasta su tipo

Selecciona **Usar ejemplo** y abre la raíz de consultas. Busca el campo `book`, revisa su argumento obligatorio `id: ID!` y selecciona `Book` para ver qué campos puedes solicitar. Un `!` al final indica un tipo que no admite valores nulos. Los corchetes indican una lista. En `[Book!]!`, los signos de exclamación indican que ni la lista ni sus elementos pueden ser nulos.

## Abre un resultado de introspección en JSON

Abre el resultado de introspección que guardaste desde tu cliente GraphQL. El explorador acepta un objeto JSON con `__schema` o una respuesta con `data.__schema`. Las consultas normales de GraphQL devuelven registros. Usa la opción de exportar el esquema del cliente o ejecuta una consulta de introspección para obtener un archivo que describa la API.
