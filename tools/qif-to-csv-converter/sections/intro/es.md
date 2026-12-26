## Cómo abrir un archivo QIF en Excel

Elige un archivo Quicken Interchange Format o prueba el ejemplo. Comprueba fechas, beneficiarios e importes y descarga el CSV. La conversión se realiza en tu navegador y no requiere iniciar sesión en el banco.

En Excel, importa mediante **Datos → Desde texto/CSV**. Selecciona UTF-8 y la coma como separador. Importa las fechas como texto si el orden no está claro: `03/04/2025` puede significar 4 de marzo o 3 de abril. Para los importes, usa los separadores decimal y de miles de la cuenta de origen. Una hoja de cálculo puede cambiar los valores si abres el CSV directamente.

## ¿Qué ocurre con las transacciones desglosadas?

Un registro QIF termina con `^`. La línea D contiene la fecha, P el beneficiario y T el importe total. Una compra de **−45,00**, dividida entre alimentación por −30,00 y artículos del hogar por −15,00, produce una fila CSV con −45,00 en la columna de importe. La celda de desglose conserva juntas las líneas de categoría, nota e importe. Al sumar la columna, la compra se cuenta una sola vez.

## Cuentas compatibles y límites

Usa exportaciones de cuentas bancarias, efectivo, tarjeta de crédito, activos o pasivos. Se leen los nombres de cuenta cuando están presentes y se omiten listas como las categorías. Exporta las inversiones por separado. La tabla no es una copia de seguridad de todos los ajustes de Quicken; conserva el archivo original.

El archivo puede contener hasta 50.000 transacciones y ocupar 8 MiB. Se admite UTF-8 con o sin marca de orden de bytes (BOM); UTF-16 requiere BOM. Si falla la decodificación UTF-8, revisa atentamente la vista previa en Windows-1252. El texto parecido a una fórmula de hoja de cálculo puede recibir un apóstrofo inicial. Para otros extractos, usa [OFX o QFX a Excel](../ofx-to-excel/). Ajusta las columnas antes de importar en el [editor CSV](../csv-editor/).
