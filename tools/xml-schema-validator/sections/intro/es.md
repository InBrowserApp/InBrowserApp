## Validar un documento XML con un esquema XSD

Pega el documento XML y su definición de esquema XML (XSD) principal o abre ambos archivos en UTF-8 desde tu dispositivo. Selecciona **Validar XML** para comprobar que los elementos, los atributos, los tipos de datos y los espacios de nombres cumplan el esquema. La validación se realiza en tu navegador.

## Interpretar los errores de validación

Los resultados distinguen entre un XML mal formado, un esquema que no se puede cargar y un documento que incumple alguna regla del esquema. Si aparece un número de línea o una ruta XML, úsalos para localizar el elemento afectado. Carga el ejemplo y sustituye `49.50` por `unknown` para ver qué ocurre cuando el esquema espera un número decimal.

## Incluir e importar otros esquemas

El validador admite XSD 1.0. Si el esquema principal hace referencia a otro archivo mediante `xs:include` o `xs:import`, despliega **Esquemas incluidos o importados** y añade los archivos referenciados. En el esquema, usa nombres relativos como `types.xsd` para apuntar a archivos de la misma carpeta. El validador busca esas referencias entre los archivos que añadas.
