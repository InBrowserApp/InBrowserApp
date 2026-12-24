## Divide un archivo JSON en archivos más pequeños

Elige **Número de registros** para importaciones por lotes o **Tamaño de archivo** para límites de carga. Selecciona el archivo, establece el límite y descarga el ZIP. Extráelo e importa las partes numeradas en orden. El procesamiento permanece en tu navegador. Cada parte es válida por sí sola.

Un archivo JSON debe contener una matriz en el nivel superior. Con dos registros por archivo, `[1, 2, 3]` se convierte en `[1,2]` y `[3]`. Para 2.500 registros y un límite de 1.000, los tres archivos contienen **1.000**, **1.000** y **500** registros. Las matrices y objetos anidados permanecen con su registro principal. Los identificadores grandes como `9007199254740993` conservan todos sus dígitos.

## Matrices JSON y JSON Lines

Usa la extensión `.json` para una matriz. Para `.jsonl` o `.ndjson`, coloca un valor JSON completo en cada línea. Se omiten las líneas vacías. Cada archivo de salida conserva el formato de entrada. Para cambiar de formato primero, usa el [conversor JSON y JSONL](/es/tools/json-jsonl-converter/).

## Cómo funciona el límite de tamaño

Un KB son 1.000 bytes y un MB son 1.000.000 bytes. El límite incluye corchetes y comas de la matriz o el salto de línea después de cada registro JSON Lines. Se aplica a cada archivo extraído. Un carácter puede ocupar varios bytes UTF-8. Si un solo registro no cabe, aumenta el límite.

Usa un archivo UTF-8 de hasta **100 MiB**. Un ZIP puede contener hasta **2.000 archivos**. Si necesitas más partes, aumenta el número de registros o el tamaño por archivo. Para volver a combinar matrices, usa [Combinar archivos JSON](/es/tools/merge-json-files/) dentro de sus límites de archivos y tamaño.
