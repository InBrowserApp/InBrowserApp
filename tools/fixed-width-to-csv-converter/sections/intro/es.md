## Dividir un informe de ancho fijo en columnas

Un archivo de ancho fijo guarda cada campo en una posición conocida. Un nombre puede contener espacios y un valor ausente puede ocupar toda una columna de relleno. Usa los anchos del diseño del registro para dividir cada línea sin adivinar dónde terminan los valores.

Pega los registros o abre un archivo UTF-8. Introduce anchos en caracteres, incluido el relleno. Con `4,12,*` el primer campo ocupa los caracteres 1 a 4, el segundo del 5 al 16 y el último todo desde la posición 17.

## Ejemplo con una coma en el nombre

Tras quitar los espacios alrededor de los campos, el CSV queda así.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

El conversor entrecomilla los campos con comas y duplica las comillas dobles internas. Desactiva el recorte para conservar el relleno. Se omiten líneas vacías. Las filas cortas conservan el texto disponible y dejan vacíos los campos ausentes. Si un registro es demasiado largo, ajusta los anchos o añade una columna comodín final antes de exportar.

## Comprobar la estructura del archivo

Los anchos cuentan puntos de código Unicode. Un carácter ancho puede ocupar dos posiciones en pantalla y un acento combinado puede usar un punto de código adicional. Los diseños basados en bytes pueden tener límites distintos. Para una codificación antigua, usa primero el [convertidor de codificación de texto](/es/tools/text-encoding-converter/). Para datos separados por tabulaciones usa el [convertidor de delimitadores CSV](/es/tools/csv-delimiter-converter/).

La conversión es local. Las hojas de cálculo pueden eliminar ceros iniciales o ejecutar fórmulas. Importa identificadores y campos no confiables como texto. Usa el [editor CSV](/es/tools/csv-editor/) para revisar los registros convertidos.
