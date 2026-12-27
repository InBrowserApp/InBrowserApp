## Convertir una columna en un filtro SQL

Copia una columna sin encabezado y pega un valor por línea. Elige **IN** para incluir coincidencias o **NOT IN** para excluirlas. Copia el fragmento después del nombre de columna en la consulta. El generador funciona localmente sin conectarse a una base de datos.

Estos tres códigos producen la consulta mostrada en modo texto.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

El apóstrofo se duplica dentro del literal SQL. La coma sigue formando parte del último código. Si los valores están en una fila separada por comas, usa primero el [convertidor de listas](/es/tools/comma-separated-list-converter/) para poner cada elemento en una línea.

## ¿Cuándo usar enteros?

Usa **Texto** para códigos postales, números de cuenta con ceros iniciales y nombres. Introduce valores sin comillas SQL. El modo entero acepta números enteros con signo opcional y elimina ceros iniciales. Conserva todos los dígitos de identificadores grandes, pero la columna de la base de datos debe admitir su rango.

Se omiten líneas vacías. Desactiva el recorte si importan los espacios exteriores. Al eliminar duplicados se conserva la primera aparición tras el formato. Para listas largas, pon cada valor SQL en una línea y usa el [formateador SQL](/es/tools/sql-formatter-and-linter/) para el resto de la consulta.

## ¿Cómo se tratan NULL y las barras inversas?

En modo texto, NULL se convierte en la cadena `'NULL'`. Un valor nulo de base de datos requiere `IS NULL`. Para incluir filas con códigos ausentes y excluir valores concretos, usa una condición como `code NOT IN ('A', 'B') OR code IS NULL`.

Usa SQLite o PostgreSQL con `standard_conforming_strings` activado. Las barras inversas permanecen literales. Otras configuraciones y bases de datos pueden interpretarlas de otro modo. En código de aplicación, vincula valores como parámetros de consulta. Para conjuntos grandes, considera cargar una tabla temporal de preparación y unirla.
