## Enumerar todas las fechas entre dos fechas

Elige las fechas inicial y final. Deja **Días** con un intervalo de **1** para incluir cada día natural, o elige **Semanas** e introduce **2** para una frecuencia quincenal a partir de la primera fecha. La fecha final solo aparece si coincide con la frecuencia. Para listar solo días laborables o fines de semana, selecciona los días correspondientes.

Por ejemplo, del viernes `2026-05-01` al martes `2026-05-05`, **De lunes a viernes** devuelve el 1, 4 y 5 de mayo. Los festivos se incluyen. Para contar días laborables excluyendo festivos concretos, usa la [calculadora de días laborables](../business-days-calculator/).

## ¿Qué ocurre los días 29, 30 o 31?

Las fechas mensuales siguen el día original del mes. Una lista que empieza el `2024-01-31` continúa con `2024-02-29`, `2024-03-31` y `2024-04-30`. Si empieza el 30 de abril, sigue el 30 de mayo, aunque el 30 de abril sea el último día del mes. Para reglas de calendario más complejas, prueba el [comprobador de RRULE](../rrule-tester/).

## Pegar fechas en Excel o Google Sheets

El formato predeterminado `YYYY-MM-DD` mantiene el orden de años, meses y días al ordenar como texto. Una fecha como `03/04/2026` puede significar el 4 de marzo o el 3 de abril según la configuración regional. Aplica formato de texto a la columna de destino antes de pegar para conservar la visualización exacta.

Añade la columna del día para colocar su nombre después de una tabulación. Copia la lista o descarga un archivo de texto UTF-8 con una fila por fecha. Las listas admiten hasta 10.000 fechas. Las fechas siguen los años bisiestos gregorianos y no cambian con el horario de verano.
