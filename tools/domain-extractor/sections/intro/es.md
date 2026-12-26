## Extraer dominios de una columna de URL

Pega una dirección web por línea desde una hoja de cálculo, una lista de marcadores o un informe. La herramienta elimina el protocolo, los datos de acceso, el puerto, la ruta, la consulta y el fragmento. Conserva la primera aparición de cada dominio en el orden original. Copia los resultados en una nueva columna o descarga un archivo de texto plano.

Por ejemplo, `https://shop.example.co.uk/cart?id=42` y `www.example.co.uk` producen un resultado: `example.co.uk`. Si conservas los subdominios obtienes dos nombres de host: `shop.example.co.uk` y `www.example.co.uk`. Desactiva la eliminación de duplicados para conservar las coincidencias repetidas.

## ¿Qué se considera un dominio?

Por defecto se obtiene el dominio registrable, también llamado dominio raíz. Incluye el sufijo público y la etiqueta situada inmediatamente a su izquierda. Tomar solo las dos últimas partes de un nombre de host daría `co.uk` para todos los sitios bajo ese sufijo.

La Public Suffix List incluida también contiene sufijos privados. Así, `alice.github.io` y `bob.github.io` siguen siendo sitios independientes. El resultado se escribe en minúsculas. Los nombres internacionales usan [Punycode](/es/tools/unicode-punycode-converter/) ASCII: `bücher.de` se convierte en `xn--bcher-kva.de`.

## ¿Por qué hay menos resultados que líneas de entrada?

La herramienta acepta enlaces HTTP y HTTPS, direcciones que empiezan por `//` y nombres de host solos con rutas opcionales. Omite líneas vacías, direcciones de correo e IP, nombres de host no válidos, sufijos sin nombre de sitio y sufijos ausentes de la lista incluida. Las líneas omitidas no dejan marcadores, aunque esté desactivada la eliminación de duplicados. El procesamiento se realiza en el navegador y no comprueba si existe el sitio web.

Para enlaces dentro de párrafos, primero puedes [extraer URL de texto](/es/tools/url-extractor/). Para el código fuente de una página, usa el [extractor de enlaces HTML](/es/tools/html-link-extractor/).
