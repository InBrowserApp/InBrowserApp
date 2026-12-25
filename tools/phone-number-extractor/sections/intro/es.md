## Cómo extraer números de teléfono de un texto

Pega datos de contacto, notas de reuniones o firmas de correo en **Texto de origen**. Por defecto, el extractor busca números internacionales que comienzan con `+`. Para incluir números nacionales, elige el país o región al que pertenecen. Los números internacionales con prefijo siguen funcionando al seleccionar una región.

Por ejemplo, elige Reino Unido para reconocer `020 7946 0958`. Se convierte en `+442079460958`, igual que `+44 20 7946 0958`. Si la lista contiene números nacionales de varios países, procesa cada grupo por separado o añade primero los prefijos internacionales correctos.

## ¿Qué números se conservan?

Los resultados siguen el orden original. Se eliminan espacios, paréntesis y guiones. Con **Eliminar duplicados** activado, solo aparece la primera aparición de cada número normalizado. Las extensiones reconocidas permanecen separadas. Por ejemplo, `+1 202-555-0148 ext. 23` se convierte en `+12025550148 ext. 23`.

Usa un número por línea o separa las entradas con comas, puntos y comas o tabulaciones. Marca explícitamente las extensiones con `ext.` o `x`. Los códigos cortos y formatos poco comunes pueden omitirse. Algunos identificadores pueden parecer números de teléfono. Una coincidencia no confirma que la línea esté activa ni identifica a su titular.

## Copiar o guardar la lista

Revisa los resultados antes de copiarlos o descargar la lista como texto UTF-8. Al pegar en una hoja de cálculo, formatea primero la columna de destino como texto para conservar el `+` inicial. El procesamiento permanece en el navegador. Pega hasta 50.000 caracteres cada vez.

Para direcciones de correo en el mismo texto, usa el [extractor de correo](../email-extractor/). Para ocultar datos personales antes de compartir un documento, usa el [editor de texto sensible](../text-redactor/).
