## Cómo buscar contactos duplicados en un archivo VCF

Desde la aplicación de contactos, exporta tu agenda como archivo vCard. Elige arriba el archivo `.vcf` en UTF-8 para revisarlo en tu dispositivo. Si quieres comparar dos exportaciones, únelas primero con el [combinador de archivos VCF](../vcf-merger/). Desactiva allí la eliminación de fichas idénticas si quieres revisar todas las copias.

Cada grupo muestra un número de teléfono o una dirección de correo que aparece en al menos dos fichas distintas. Compara los nombres, las organizaciones y los datos de contacto. Por ejemplo, dos versiones de un contacto pueden tener el mismo correo y solo una incluir el móvil. Antes de excluir la ficha antigua, comprueba que no contenga información que aún necesites.

## ¿Qué datos se consideran coincidentes?

- Al comparar los correos se ignoran las diferencias entre mayúsculas y minúsculas. Se conservan los puntos y las etiquetas añadidas con el signo más.
- Los teléfonos deben tener al menos siete dígitos. Se ignoran los espacios, paréntesis, puntos y guiones. Por ejemplo, `+1 (202) 555-0142` coincide con `+12025550142`. El signo más inicial sí cuenta. No se deduce el prefijo internacional. Se omiten los números con extensiones o instrucciones adicionales de marcación.
- También se revisan los correos y teléfonos secundarios. El nombre por sí solo no basta para que dos fichas coincidan.

Una familia puede compartir un teléfono fijo y varios compañeros de trabajo pueden usar el mismo buzón. En esos casos, conserva ambas fichas. Una ficha puede aparecer en varios grupos. Su número indica la posición en el archivo original y, si la excluyes, se excluye en todos los grupos.

## ¿Qué ocurre con los contactos originales?

Al principio se incluyen todos los contactos. La descarga contiene las fichas que conserves en su orden original, incluso las que no tienen coincidencias. Cada ficha mantiene sus fotos y campos personalizados. Los datos de las fichas excluidas no se incorporan a otras. Guarda una copia de seguridad y revisa el archivo nuevo antes de importarlo. Si la agenda aún contiene los originales, la importación puede crear nuevos duplicados.

Para ver los campos principales en una hoja de cálculo, usa el [conversor de vCard y CSV](../vcard-csv-converter/).
