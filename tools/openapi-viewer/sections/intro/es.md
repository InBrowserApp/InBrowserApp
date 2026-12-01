## Consulta la documentación OpenAPI desde un archivo local

Abre un archivo OpenAPI en YAML o JSON, o pega su contenido y elige **Ver documentación**. El visor convierte los documentos OpenAPI 3.0 y 3.1 en una referencia con buscador. Úsalo para revisar el contrato de una API durante el desarrollo, examinar una especificación que te hayan enviado o averiguar qué campos admite un endpoint. El documento permanece en tu navegador.

## Comprueba qué acepta y qué devuelve un endpoint

Elige **Usar ejemplo** y selecciona `GET /books/{id}`. En **Parámetros** verás que `id` es un parámetro de ruta obligatorio. En **Respuestas**, despliega la respuesta `200` y selecciona `Book` para consultar el esquema reutilizable. Si quieres revisar una operación de escritura, selecciona `POST /books` y busca en **Cuerpo de la solicitud** el tipo de contenido, el esquema y los ejemplos que incluya la especificación.

## Abre una especificación repartida en varios archivos

El visor sigue las referencias dentro del documento, como `#/components/schemas/Book`. Si una referencia apunta a otro archivo o URL, reúne los archivos en un solo documento OpenAPI y abre esa copia. Mientras tanto, puedes consultar las partes de la especificación que ya están disponibles.
