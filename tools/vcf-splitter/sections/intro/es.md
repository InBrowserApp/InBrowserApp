## Cómo dividir un VCF en contactos individuales

Una aplicación de teléfono o correo puede exportar toda una libreta de direcciones en un solo archivo VCF. Si otra aplicación solo importa a la primera persona, divide la exportación antes de importarla. Elige el archivo, deja **Contactos por archivo** en 1 y selecciona **Dividir VCF**. Descarga el archivo numerado de un contacto o extrae el ZIP para obtener todos.

## Crear lotes más pequeños para importar

Ajusta los contactos por archivo al límite de importación de la aplicación de destino. Con **105 contactos** y grupos de **50**, los archivos contienen los contactos 1–50, 51–100 y 101–105 en el orden original. Los números de archivo indican el orden de exportación, que puede diferir del de tu aplicación de contactos.

## ¿Qué ocurre con fotos y teléfonos?

El divisor conserva registros vCard completos, incluidos varios números de teléfono, fotos incrustadas y campos personalizados. Conserva los contactos repetidos. Para eliminar copias idénticas o volver a combinar archivos, usa el [combinador VCF](/es/tools/vcf-merger/). Para revisar los datos en una hoja de cálculo, usa el [conversor de vCard a CSV](/es/tools/vcard-csv-converter/).

El archivo debe contener vCards completas de versión 2.1, 3.0 o 4.0. Cada tarjeta comienza con `BEGIN:VCARD` y termina con `END:VCARD`. Si la exportación termina a mitad de una tarjeta, exporta de nuevo la libreta. El procesamiento permanece en tu navegador. Los archivos descargados contienen datos personales: comparte solo las tarjetas que deseas enviar.
