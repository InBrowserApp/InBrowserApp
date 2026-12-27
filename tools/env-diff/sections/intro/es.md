## Cómo comparar dos archivos .env

Elige archivos locales o pega su contenido en cada panel. Usa `.env.example` como A y el archivo a revisar como B. **Solo en A** enumera variables ausentes de B. **Solo en B** muestra claves adicionales que quizá quieras documentar. Intercambia los archivos para invertir la comparación.

Por ejemplo, si A contiene `PORT=3000` y `LOG_LEVEL=info`, mientras B contiene `PORT=8080` y `DEBUG=false`, el informe muestra `LOG_LEVEL` solo en A, `DEBUG` solo en B y `PORT` entre valores distintos. Una asignación vacía como `TOKEN=` cuenta como variable definida.

## ¿Qué cuenta como diferencia?

Los nombres distinguen mayúsculas y minúsculas. El orden, los comentarios y las comillas equivalentes no afectan al resultado. El analizador admite el prefijo opcional `export` y valores entre comillas de varias líneas. Usa letras (A–Z, a–z), dígitos (0–9) y guiones bajos en nombres que empiecen por letra o guion bajo. Pon entre comillas un valor que contenga un `#` literal. Si un nombre aparece dos veces, se usa la última asignación. Corrige líneas inválidas en tu editor y vuelve a cargar el archivo.

La comparación usa cadenas, así que `001` difiere de `1`. Referencias como `${HOST}` permanecen literales. No se ejecutan comandos de shell. Comprueba las reglas de expansión y escape de tu cargador. El [convertidor .env](/es/tools/env-converter/) usa el mismo analizador para JSON y YAML.

## Compartir un informe de configuración

La herramienta lee ambas entradas en el navegador. Los valores se ocultan y se excluyen del informe copiado. Los nombres pueden revelar servicios internos, así que revisa el informe antes de compartirlo. Borra las entradas al terminar. Usa [comparación de texto](/es/tools/text-diff/) para revisar línea por línea archivos no sensibles cuando importen comentarios y formato.
