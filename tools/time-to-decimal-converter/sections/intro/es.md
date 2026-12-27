## Convertir horas trabajadas a horas decimales

Pega una duración por fila. Puedes combinar horas y minutos, horas con segundos y horas decimales en la misma columna. Copia cualquiera de las columnas de resultados a tu hoja de cálculo. Las filas vacías se conservan y cada fila se convierte por separado.

Por ejemplo, **7:30 son 7,5 horas**, porque 30 minutos son media hora. Introducir 7,30 como decimal significa 7 horas y 18 minutos. Los dos puntos separan unidades de tiempo y el separador decimal indica una fracción de hora.

## Cómo convertir en ambos sentidos

- **Tiempo a decimal**: divide los minutos entre 60 y los segundos entre 3.600 y suma ambos a las horas. Para `2:15:36`, el resultado es `2 + 15/60 + 36/3600 = 2,26` horas.
- **Decimal a tiempo**: multiplica por 3.600 y redondea al segundo más cercano. Para 7,25 horas, 26.100 segundos dan `7:15:00`.
- **Turnos largos y correcciones**: `27:15` da 27,25 horas. Una deducción de `-0:30` da −0,5 horas. En hojas de cálculo usa el formato de duración `[h]:mm:ss` para mostrar más de 24 horas.

## Redondeo para facturación y nóminas

La columna decimal usa como máximo los decimales seleccionados. Cuatro decimales conservan los segundos enteros al convertir de vuelta. Con dos, un minuto se redondea a 0,02 horas, que se convierte en 72 segundos. La columna de tiempo siempre usa la entrada original.

Para sumar, usa el [sumador de tiempo](/es/tools/time-adder/) antes de redondear. Para horas de inicio y fin con pausas, usa la [calculadora de horas de trabajo](/es/tools/work-hours-calculator/).
