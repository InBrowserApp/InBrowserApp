## Cómo convertir una columna de fechas a YYYY-MM-DD

Copia una columna de fechas de la hoja de cálculo sin el encabezado. Pégala aquí, elige el orden de entrada y selecciona `YYYY-MM-DD` para obtener fechas ISO 8601. Por ejemplo, con el día primero, `9/2/2024` se convierte en `2024-02-09`. Las filas vacías permanecen en su lugar para que puedas pegar los resultados junto a la columna original.

Para conservar el formato exacto y los ceros iniciales, configura las celdas de destino como texto sin formato antes de pegar. También puedes descargar las fechas en un archivo TXT. La conversión se realiza en el navegador.

## ¿03/04/2026 significa marzo o abril?

Con `DD/MM/YYYY`, la fecha es el 3 de abril. Con `MM/DD/YYYY`, es el 4 de marzo. El modo automático comprueba cada fila por separado y pide elegir el orden cuando ambas interpretaciones son posibles. Una barra por sí sola no indica qué convención usó el remitente.

Para ocho dígitos sin separadores, elige el orden explícitamente. Por ejemplo, `20240229` con el año primero es el 29 de febrero de 2024. Ese mismo día no es válido en 2023. Los años van de `0001` a `9999` en el calendario gregoriano. La herramienta cambia la escritura sin desplazar fechas entre zonas horarias.

## ¿Qué fechas puedo pegar?

Usa fechas numéricas sin hora. Para un valor como `45292`, usa el [conversor de fechas de Excel](../excel-date-converter/). Para segundos o milisegundos desde 1970, usa el [conversor de marcas de tiempo Unix](../unix-timestamp-converter/). Para crear un intervalo de fechas, prueba el [generador de listas de fechas](../date-list-generator/).
