## Abrir un extracto MT940 en Excel

Elige un extracto bancario SWIFT MT940 en texto sin formato, normalmente guardado como `.sta`, `.mt940` o `.txt`. Revisa la vista previa y descarga el CSV. La conversión se realiza en el navegador. Usa UTF-8 cuando esté disponible. Si la herramienta detecta otra codificación, prueba Windows-1252. Comprueba nombres y acentos con el original.

En Excel, importa el CSV como UTF-8 con coma como delimitador. Configura cuentas, fechas y referencias como **Texto** para conservar los ceros iniciales. Los importes usan punto decimal. Filtra por cuenta y moneda antes de sumarlos.

## Cómo leer las transacciones

Cada apunte `:61:` genera una fila. Desde la perspectiva del titular, un débito `D12,50` se convierte en **-12.50** y un crédito `C25,00` en **25.00**. Un débito revertido (`RD`) es positivo y un crédito revertido (`RC`) es negativo. Se excluyen los saldos inicial y final.

- `:25:` identifica la cuenta. El saldo inicial proporciona la moneda del extracto.
- La fecha valor conserva el formato **YYMMDD**. La fecha de apunte opcional conserva **MMDD**. El archivo no especifica el siglo.
- El CSV conserva el código de transacción, las referencias y los detalles `:86:` disponibles. Los códigos específicos del banco permanecen como texto. Un apóstrofo inicial puede proteger texto que parezca una fórmula de hoja de cálculo.

## ¿Qué archivos son compatibles?

Usa extractos completos con saldos iniciales `:60F:` o `:60M:` y saldos finales `:62F:` o `:62M:`. El límite es de 8 MiB y 50.000 transacciones. Este conversor no concilia saldos ni procesa informes intradía MT942. Conserva el extracto original para verificarlo.

Para extractos XML ISO 20022 usa [CAMT.053 a CSV](/es/tools/camt-to-csv-converter/). Para crear un libro de cálculo usa [CSV a XLSX](/es/tools/csv-to-xlsx-converter/).
