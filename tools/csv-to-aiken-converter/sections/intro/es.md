## Importar preguntas de una hoja de cálculo a Moodle

El [formato Aiken](https://docs.moodle.org/en/Aiken_format) sirve para preguntas de opción múltiple con una sola respuesta correcta. Pega las celdas de Excel o Google Sheets con el encabezado, o abre un archivo CSV o TSV UTF-8. Las preguntas y respuestas permanecen en este navegador.

1. Usa el encabezado literal `Question,A,B,C,Answer`. Conserva la primera y última etiqueta en inglés. Usa de 2 a 26 columnas consecutivas de opciones desde `A`.
2. Escribe una pregunta por fila y la letra correcta en `Answer`. Deja vacías las opciones sin usar a la derecha, antes de la respuesta.
3. Revisa la vista previa y descarga el TXT. En el banco de preguntas de Moodle, elige **Importar**, selecciona **Formato Aiken**, sube el archivo y comprueba las respuestas antes del cuestionario.

## Cómo se convierte una fila en pregunta

Con el encabezado anterior, `¿Cuánto es 6 × 7?,42,36,,A` deja C vacío. Moodle relaciona la letra con el orden del archivo aunque después se mezclen las opciones.

```text
¿Cuánto es 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Corregir errores habituales de importación

- Separa las columnas con comas, tabulaciones o punto y coma. En archivos CSV, encierra entre comillas dobles las preguntas que contengan una coma. Revisa las columnas desplazadas con el [editor CSV](/es/tools/csv-editor/).
- Mantén cada pregunta y opción en una línea. Moodle interpreta una línea que empieza por `A)` o `B.` como opción y `ANSWER:` como respuesta. Reformula las preguntas que empiecen así.
- La numeración de registros cuenta el encabezado como 1 y omite las líneas vacías. Corrige el registro indicado para habilitar la exportación. Usa GIFT o Moodle XML para varias respuestas correctas o comentarios.

Para apuntes de dos columnas, usa el [creador de tarjetas](/es/tools/flashcard-maker/) y practica en el navegador.
