## Generar un ejemplo JSON a partir de un esquema

Pega un JSON Schema o abre un archivo JSON en UTF-8 y selecciona **Generar ejemplo**. La herramienta crea un ejemplo y comprueba que cumpla el esquema antes de mostrarlo. Copia o descarga los datos JSON para documentar una API, preparar datos de prueba o desarrollar una aplicación. El navegador realiza tanto la generación como la validación.

## Cómo se eligen los valores

El generador tiene en cuenta las propiedades y las restricciones del esquema, como los campos obligatorios, las enumeraciones, los elementos de los arrays y los formatos habituales de texto. Si hay valores en `examples` o `default`, los prueba primero. Si no son válidos, puede generar otros. Por ejemplo, si `role` solo admite `"admin"` y `"member"`, el resultado usa uno de esos valores. Vuelve a generar el ejemplo si quieres probar otra combinación.

## Versiones y referencias

Usa JSON Schema Draft 7 o 2020-12. Si el esquema no contiene `$schema`, se interpreta como 2020-12. Usa un puntero JSON local para referirte a definiciones del mismo archivo, como en `"$ref": "#/$defs/user"`. Si la herramienta no encuentra un ejemplo que cumpla el esquema, prueba con uno más sencillo. El esquema puede ser válido aunque el generador no encuentre un valor que lo cumpla.
