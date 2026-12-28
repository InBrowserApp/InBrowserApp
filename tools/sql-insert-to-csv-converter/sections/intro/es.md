## Convertir sentencias INSERT a CSV

Pega una o varias sentencias `INSERT INTO` o abre un archivo SQL UTF-8. La conversión se ejecuta en el navegador sin conectar una base de datos. La vista previa se actualiza al editar. Copia o descarga el CSV completo para revisar datos iniciales en una hoja de cálculo.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

La lista de columnas proporciona el encabezado. Sin ella, el CSV comienza con la primera fila de datos. Mantén coherentes la tabla, el esquema opcional, el orden de columnas y las comillas de identificadores. Separa las sentencias con punto y coma.

## ¿Qué SQL puedo usar?

Usa `INSERT INTO … VALUES` sencillo con números decimales, booleanos, `NULL` y cadenas entre comillas simples. Duplica el apóstrofo dentro de una cadena. Las comas y saltos de línea dentro de cadenas permanecen en el mismo campo. Las barras inversas en cadenas ordinarias son literales. En cadenas de escape PostgreSQL solo se admiten barras inversas duplicadas y apóstrofos escapados. Usa comillas dobles o acentos graves para identificadores con espacios.

La herramienta lee filas literales. No ejecuta consultas, evalúa funciones, aplica valores predeterminados ni restaura volcados. Elimina primero definiciones de esquema y otras sentencias. Para una base SQLite real abre el [visor SQLite](/es/tools/sqlite-viewer/). Para generar sentencias desde filas usa [CSV a SQL INSERT](/es/tools/csv-to-sql-insert-converter/).

## NULL, texto y fórmulas de hoja de cálculo

Por defecto SQL `NULL` y una cadena vacía producen un campo vacío. La opción NULL escribe `NULL` para valores ausentes, que se ve igual que la cadena literal `'NULL'`. CSV no guarda tipos de base de datos.

La protección contra fórmulas añade un apóstrofo al texto que podría activar fórmulas. Desactívala solo para entradas fiables si necesitas el texto original. Importa identificadores como texto para conservar ceros iniciales y números largos. El [editor CSV](/es/tools/csv-editor/) ayuda a revisar los campos exportados.
