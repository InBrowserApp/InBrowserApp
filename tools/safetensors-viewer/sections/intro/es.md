## Inspeccionar un archivo de modelo Safetensors

Abre o arrastra un archivo local `.safetensors` para ver qué tensores contiene. Puedes inspeccionar un checkpoint, un adaptador LoRA o un fragmento de un modelo dividido en varios archivos. Usa el archivo de ejemplo para probar el visor. El navegador lee el prefijo de longitud y la cabecera JSON, por lo que puede inspeccionar archivos de varios gigabytes sin cargar en memoria ni enviar los pesos del modelo.

## Buscar nombres, dimensiones y tipos de datos de los tensores

Busca el nombre de una capa o de un parámetro, como `encoder` o `weight`. Cada fila muestra las dimensiones declaradas, el tipo de datos y el número de bytes que ocupa el tensor. Por ejemplo, `[768, 768]` describe una matriz, `F16` indica coma flotante de 16 bits y `BF16` indica bfloat16. Usa estos datos para comparar capas o comprobar si un checkpoint contiene los nombres y las dimensiones que esperabas.

## Leer metadatos de checkpoints y adaptadores LoRA

Safetensors permite guardar campos de texto personalizados en la cabecera. Según la herramienta de exportación, estos campos pueden indicar la configuración del entrenamiento, la biblioteca que escribió el archivo o el formato de los pesos. Copia los metadatos como JSON para guardarlos junto con tus notas. Abre cada fragmento por separado para ver sus tensores y campos.
