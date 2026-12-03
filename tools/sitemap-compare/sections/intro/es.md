## Comprobar qué ha cambiado en tu sitemap

Compara sitemaps XML antes y después de un rediseño, una migración de CMS o un cambio en el generador de sitemaps. Detecta URL nuevas, páginas que ya no aparecen en la lista y direcciones que aparecen más de una vez en alguno de los archivos. La comparación se hace en tu navegador con los archivos o el XML que proporciones.

## Comparar los archivos antes y después

Pega el XML original en **Antes** o selecciona **Abrir archivo XML**. Añade la versión nueva en **Después** y pulsa **Comparar sitemaps**. Usa **Cargar ejemplo** para ver un caso con una categoría nueva, una página antigua eliminada y una URL que figura dos veces.

Si tu sitio es grande, compara dos índices de sitemaps para ver qué ha cambiado en la lista de URL de sitemaps secundarios. Para revisar páginas individuales, abre el sitemap secundario correspondiente de cada versión y compara esos dos archivos.

## Interpretar las diferencias entre URL

**Añadidas** y **Eliminadas** muestran las URL que solo aparecen en una de las versiones. **En ambos** muestra las que figuran en los dos archivos. **Duplicadas** indica cuántas veces aparece cada URL en cada archivo. Una URL puede aparecer en ese grupo y también en otro. Filtra por una parte de la URL y usa **Copiar URL** para llevar la lista filtrada a una lista de comprobación de la migración o una hoja de cálculo.

La comparación lee los valores de `<loc>` y compara el texto completo después de quitar los espacios en blanco de ambos extremos. Un host distinto o un cambio en la cadena de consulta o en la barra final cuentan como una URL diferente. Los cambios en `lastmod` u otros campos dejan intactos los grupos de URL. Si una URL no aparece en el sitemap nuevo, comprueba si la omisión es intencional y revisa por separado la página publicada.
