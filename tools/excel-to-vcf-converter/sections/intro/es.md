## Convertir una lista de Excel en contactos de teléfono

Abre un libro XLSX o XLS y elige una hoja. Usa una fila por persona. El convertidor lee las filas no vacías de la hoja visible seleccionada, incluidas las filtradas u ocultas. Elimina las filas que quieras excluir antes de abrir el archivo. El procesamiento se realiza en tu navegador.

Si la primera fila contiene etiquetas, deja activada la opción de encabezado. Revisa las columnas sugeridas y asigna los encabezados personalizados. Las letras de columna distinguen las etiquetas repetidas. Si la lista no tiene encabezados, desactiva la opción para incluir el primer contacto.

## Comprobar nombres y números de teléfono

Por ejemplo, asigna la columna `Client` al nombre completo y `Mobile` al teléfono. Una fila con `Alex Rivera` y `+1 202 555 0142` se convierte en un contacto. Si el nombre completo está vacío, el convertidor usa el nombre y los apellidos juntos; si faltan, usa la empresa, el teléfono o el correo, en ese orden. Las filas sin identificador se cuentan como omitidas.

Guarda los teléfonos como texto para conservar los prefijos de país y los ceros iniciales. El convertidor puede conservar los ceros de un formato de visualización guardado, pero no recuperar cifras que Excel ya haya eliminado o redondeado. Recalcula las fórmulas y guarda el libro antes de convertirlo.

## Importar el archivo VCF

Descarga un archivo vCard 3.0 en UTF-8 para la hoja seleccionada. Abre el VCF en tu aplicación de contactos o selecciónalo en «Importar» en Contactos de Google. El convertidor exporta un teléfono y un correo por contacto. Importar la misma lista dos veces puede crear duplicados.

Para una lista CSV, usa el [convertidor de vCard y CSV](../vcard-csv-converter/). Para separar las tarjetas en archivos individuales, usa el [divisor de VCF](../vcf-splitter/).
