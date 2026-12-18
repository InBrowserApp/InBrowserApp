## Calcular un dígito de control faltante

Elige el formato del número completo. Pega un identificador por línea, incluidos los ceros iniciales. Por ejemplo, selecciona **GTIN-13 (EAN-13) / GLN** e introduce `400638133393`. La calculadora añade `1` para obtener `4006381333931`. Introduce el número completo para comprobar su último dígito.

Un número de 12 dígitos puede ser un UPC-A completo o los primeros 12 dígitos de un EAN-13. El formato elegido determina la operación. Para listas con formatos mixtos, comprueba cada formato por separado.

## ¿Qué formato GS1 debo elegir?

- **GTIN-8 (EAN-8)**: 7 dígitos más un dígito de control. El UPC-E comprimido sigue otras reglas.
- **GTIN-12 (UPC-A)**: 11 dígitos más un dígito de control.
- **GTIN-13 (EAN-13)** y **GLN**: 12 dígitos más un dígito de control. Un GLN identifica una entidad o ubicación.
- **GTIN-14**: 13 dígitos más un dígito de control; suele identificar una caja de productos.
- **SSCC**: 17 dígitos más un dígito de control para identificar una unidad logística, como un palé. Omite el identificador de aplicación `(00)`.

## Cómo funciona el dígito de control GS1

Empezando por el dígito situado más a la derecha **antes** del dígito de control, multiplica alternativamente por 3 y 1 y suma los resultados. Para `400638133393`, la suma es 89. Al añadir 1 se obtiene 90, el siguiente múltiplo de diez. Si la suma ya termina en cero, el dígito de control es 0.

Una discrepancia puede deberse a cualquier posición. Compara todo el número con la fuente antes de cambiarlo. Un dígito de control correcto no demuestra que GS1 haya emitido el número ni que pertenezca a una empresa concreta.

Al pegar los resultados en una hoja de cálculo, aplica formato de texto a la columna de destino para conservar los ceros iniciales y los números largos. Usa el [generador de códigos de barras](/es/tools/barcode-generator/) para crear un código o el [analizador de códigos GS1](/es/tools/gs1-barcode-parser/) para separar los campos de una lectura.
