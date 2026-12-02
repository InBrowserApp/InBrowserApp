## Cómo extraer datos de una factura OFD

Elige o arrastra una factura china de IVA en formato `.ofd`. El navegador lee los datos estructurados del archivo y muestra la información de la factura. Pulsa **Copiar datos** para pegar las etiquetas y los valores en otra aplicación. Pulsa **Descargar JSON** para guardar un archivo que puedas usar en un script o en otro sistema. La factura se queda en tu dispositivo.

## Qué campos de la factura están disponibles

El resultado puede incluir el número de factura y, si figura en el archivo, su código. También puede mostrar la fecha de emisión, los nombres y las identificaciones fiscales del comprador y el vendedor, el importe sin impuestos, el importe del impuesto y el total con impuestos. Solo se muestran los campos disponibles en la factura. El JSON guarda los valores como texto para conservar los ceros iniciales de los números de factura y todos los decimales de los importes.

## Qué facturas OFD puedes usar

Usa una factura china de IVA original cuyo archivo OFD contenga el XML de la factura o etiquetas estructuradas que señalen su texto. Los archivos que solo contienen imágenes y los documentos OFD sin esos datos quedan fuera de la extracción. Algunas facturas totalmente digitales se entregan en un XML separado. La herramienta abre archivos OFD y extrae los campos de cabecera sin verificar las firmas electrónicas ni leer las líneas de factura.

Usa el [visor de OFD](../ofd-viewer/) para leer la factura tal como aparece en la página o [convierte OFD a PDF](../ofd-to-pdf-converter/) para compartir una copia con diseño fijo.
