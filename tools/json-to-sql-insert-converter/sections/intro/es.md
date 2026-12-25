## Convierte una respuesta de API en filas SQL

Pega un objeto JSON o una matriz de objetos, o abre un archivo UTF-8. Elige la base de datos que ejecutará las sentencias e introduce el nombre de una tabla existente sin comillas alrededor. Introduce el esquema por separado si es necesario. Revisa la vista previa antes de copiar o descargar el SQL. El conversor funciona localmente y nunca se conecta a la base de datos.

Por ejemplo, con SQLite y la tabla `users`, esta entrada

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

produce

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Cómo se asignan valores JSON a SQL

Cada clave distinta de nivel superior se convierte en un nombre de columna entre comillas. Una clave ausente y JSON `null` producen SQL `NULL`, por lo que un campo ausente no activa el valor predeterminado de la columna. Las cadenas vacías permanecen vacías. SQLite trata como idénticos los nombres de columna ASCII que solo difieren en mayúsculas.

Los números se emiten tal como están escritos. La base de datos y el tipo de columna determinan la precisión almacenada. Conserva identificadores como `"0012"` como cadenas en columnas de texto. Los booleanos se convierten en `TRUE` o `FALSE` en PostgreSQL y `1` o `0` en SQLite.

Los objetos y matrices anidados permanecen juntos como texto JSON. Para dividir propiedades anidadas en columnas, usa primero el [aplanador JSON](../json-flattener/). Para datos de hojas de cálculo, usa el [conversor de CSV a SQL](../csv-to-sql-insert-converter/).

La salida usa lotes de hasta 500 filas. Comprueba tipos de columna, restricciones y permisos antes de ejecutarla. Repetir una inserción puede duplicar datos o infringir una restricción de unicidad.
