## Cómo detectar saltos en una columna

Pega hasta 100.000 valores de Excel sin encabezado, en cualquier orden. Usa enteros no negativos de hasta 30 dígitos, sin prefijos ni separadores de miles. La coma separa entradas, así que escribe mil como `1000`. Se comprueba de uno en uno desde el mínimo hasta el máximo, ambos incluidos. **Inicio** y **Fin** permiten ampliar el intervalo sin excluir datos. Cada campo vacío se calcula automáticamente.

## Ejemplo con facturas repetidas

En `0012, 0010, 0012, 0015` faltan `0011`, `0013`, `0014`. Se omite la segunda aparición de `0012`. Si indicas `0009` como inicio, también aparecerá ese número. Se conservan los ceros iniciales si todos los códigos tienen la misma longitud y alguno lleva ceros de relleno.

Copia un número por línea o agrupa los consecutivos en rangos como `0013–0014`. Con más de 50.000 números faltantes se agrupan automáticamente. Da formato de texto a la columna de destino antes de pegar para conservar ceros iniciales e identificadores largos.

## ¿Siempre falta un registro?

Revisa los registros originales. Puede haber números reservados o facturas anuladas. Para códigos con letras o saltos previstos, contrasta la lista completa con el [comparador de listas](../list-comparer/). Si el paso fijo es distinto de uno, usa la [calculadora de sucesiones](../sequence-calculator/).
