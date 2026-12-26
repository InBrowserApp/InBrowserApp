## ¿Puede Googlebot rastrear esta URL?

Pega las reglas del archivo `/robots.txt` del sitio, introduce una URL completa o una ruta como `/shop/item` y elige un nombre de rastreador. El resultado se actualiza mientras editas. El número de línea indica qué regla determina el resultado. Para crear un archivo, abre el [generador de robots.txt](../robots-txt-generator/).

El comprobador aplica las reglas proporcionadas a la ruta y a la cadena de consulta. Ignora fragmentos como `#reviews`. No contacta con el sitio, comprueba respuestas HTTP ni verifica que el archivo pertenezca a ese host. En producción deben coincidir el esquema, el host y el puerto.

## ¿Qué regla prevalece?

El comprobador combina los grupos con el mismo token de agente de usuario sin distinguir mayúsculas de minúsculas. Solo usa el grupo `*` si no hay un grupo que coincida exactamente. Prueba un token de producto como `Googlebot` o `Bingbot`, no la cadena completa de agente de usuario de un navegador. Algunos rastreadores pueden usar alias u otros grupos alternativos.

Las rutas distinguen mayúsculas de minúsculas. Prevalece el patrón coincidente más largo y, en caso de empate, gana `Allow`. Por ejemplo, `Disallow: /shop/` bloquea `/shop/item`, pero `Allow: /shop/public/` permite a un rastreador visitar `/shop/public/catalog`. Un `Disallow:` vacío no impone restricciones.

Un asterisco coincide con cero o más caracteres. Un signo de dólar final marca el final. Así, `Disallow: /*.pdf$` bloquea `/guide.pdf`, pero no coincide con `/guide.pdf?v=2`. El comprobador acepta hasta 500 KiB y evalúa `User-agent`, `Allow` y `Disallow`. Otros campos como `Sitemap` no determinan el acceso de rastreo.

## ¿Puede aparecer una página bloqueada en los resultados de búsqueda?

Sí. Los buscadores pueden descubrir su URL mediante enlaces. Un rastreador bloqueado por robots.txt generalmente no puede leer la instrucción `noindex` de una página. Usa autenticación para el contenido privado. Consulta las reglas de coincidencia en [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) y los [ejemplos de Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
