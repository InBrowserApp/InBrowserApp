## Qué contiene un código de barras GS1

Un código de barras GS1 puede contener varios valores en una sola lectura. Cada identificador de aplicación (IA) de GS1 indica qué dato viene a continuación. En `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, el IA (01) es el GTIN, el (17) es la fecha de caducidad en formato YYMMDD, el (10) es el número de lote y el (21) es el número de serie. Cada campo aparece en una fila y se conservan los ceros iniciales.

## Pega la lectura del escáner o un enlace GS1 Digital Link

Pega el texto leído de un código GS1-128, GS1 DataMatrix o GS1 QR, o usa el texto con paréntesis impreso debajo del código de barras. Las URL de GS1 Digital Link, como `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231`, también se pueden analizar directamente en el navegador. Pulsa **Copiar campos** para guardar un registro legible de los valores extraídos.

## Comprueba los separadores y las fechas

La lectura sin paréntesis lleva un separador de grupo después de cada valor de longitud variable, como el número de lote, si hay otro campo a continuación. Si el escáner omite el separador, usa el texto con paréntesis o configura el escáner para que lo transmita. El analizador también admite `{GS}` como separador de grupo visible en los datos sin paréntesis. Consulta la [referencia de identificadores de aplicación de GS1](https://ref.gs1.org/ai/) para ver la diferencia entre el IA (15), consumo preferente, y el IA (17), caducidad.
