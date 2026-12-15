## Convertir un array JSON a JSON Lines

Elige **JSON → JSONL** y pega un array JSON. Selecciona **Convertir a JSONL** para colocar cada elemento en una línea distinta. Al abrir un archivo UTF-8 o cargar el ejemplo, la conversión se inicia de inmediato. Si el archivo tiene la extensión `.jsonl` o `.ndjson`, se selecciona automáticamente el sentido inverso.

Por ejemplo, una API puede devolver dos eventos en un mismo array.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

El archivo JSONL contiene dos registros, sin corchetes alrededor del conjunto ni comas entre las líneas.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Convertir JSONL o NDJSON a un array JSON

Elige **JSONL → JSON** para reunir entradas de un archivo de log o registros exportados en un solo array. Cada línea que no esté en blanco debe contener un único valor JSON completo. Un registro puede ser un objeto, una cadena, un número, un booleano, `null` o un array. Un array anidado se conserva como un solo elemento.

El convertidor omite las líneas en blanco. Si un registro está incompleto, indica el número de línea del archivo original. Corrige esa línea y vuelve a convertir los datos o abre el [Visor y validador de JSONL](/es/tools/jsonl-viewer/) para revisar cada registro por separado.

## ¿Qué se conserva durante la conversión?

El convertidor conserva el orden de los registros, todos los dígitos de los identificadores numéricos como `9007199254740993` y los espacios dentro de las cadenas. Para que el registro ocupe una sola línea, escribe los saltos de línea de las cadenas como `\n`. Un objeto JSON aislado se convierte en una línea. Al convertirla de nuevo a JSON, obtienes un array que contiene ese objeto. Un array vacío genera un archivo JSONL vacío.

Los archivos se procesan sin salir de tu navegador. Puedes copiar o descargar el resultado completo aunque solo veas una parte en la vista previa. Si necesitas una hoja de cálculo con una fila por objeto, usa el [Convertidor de JSONL a CSV](/es/tools/jsonl-to-csv-converter/).
