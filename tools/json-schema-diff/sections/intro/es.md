## Comparar versiones de JSON Schema antes de cambiar una API

Revisa dos versiones de JSON Schema para detectar propiedades que pasan a ser obligatorias, tipos que han cambiado y valores de enumeración añadidos o eliminados. Pega cada esquema o abre un archivo JSON local. La comparación se ejecuta en tu navegador.

## Localizar cada diferencia en el esquema

Pon la versión publicada en **Antes** y la propuesta en **Después**. Después, selecciona **Comparar esquemas**. **Cargar ejemplo** muestra un esquema de respuesta de API en el que `name` pasa a ser obligatorio, `id` cambia de `integer` a `string` y se añade `archived` a la enumeración `status`.

El resultado muestra el JSON Pointer de cada palabra clave modificada. Por ejemplo, `/properties/id/type` apunta a la declaración `type` de `id`. Usa los grupos para revisar las propiedades obligatorias, los tipos o los valores de enumeración, o filtra por una parte de un puntero. Si solo cambia el orden de los nombres de propiedades obligatorias, los tipos o los valores de enumeración, el resultado se mantiene igual.

## Revisar el efecto en tu API

La comparación recorre las propiedades declaradas, las definiciones con nombre en `$defs` y `definitions`, y los esquemas de los elementos de arrays. También muestra los cambios directos de `$ref`. Para comparar el contenido de un archivo referenciado por separado, compara directamente las versiones de ese archivo.

Cuando una propiedad pasa a ser obligatoria, revisa los datos que la omiten. Si se elimina un valor de enumeración, comprueba los ejemplos y los clientes que aún lo envían. El informe abarca las palabras clave mostradas. Usa un validador de JSON Schema con datos representativos para comprobar el efecto combinado del esquema y sus reglas de validación.
