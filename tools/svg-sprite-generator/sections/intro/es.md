## Combinar iconos SVG en un solo sprite

Elige dos o más archivos SVG o prueba el ejemplo. El generador coloca cada icono en un elemento `<symbol>` y le asigna un ID único a partir de su nombre de archivo. Conserva el viewBox y la relación de aspecto de cada icono y cambia sus referencias internas para evitar que se mezclen los degradados, las máscaras y los trazados de recorte. Revisa las vistas previas y quita los iconos que no quieras incluir.

## Descargar el sprite y reutilizar los iconos en HTML

Descarga `sprite.svg` y colócalo en el mismo sitio web que tu HTML. Usa el botón de copiar junto a un icono para obtener un elemento `<svg>` con una referencia `<use>` como `sprite.svg#home`. Ajusta la ruta del archivo, el ancho y el alto para que encajen en tu página. El código copiado trata el icono como decorativo. Si el icono tiene significado por sí solo, añade una etiqueta de texto al SVG exterior y elimina `aria-hidden`.

## Preparar los SVG para un conjunto de iconos reutilizables

Usa iconos SVG autocontenidos con un `viewBox` o con dimensiones explícitas. Puedes pasar las reglas CSS estáticas a los elementos a los que se aplican. Si un estilo depende de una consulta de medios o de una interacción, conviértelo en atributos SVG estáticos o estilos en línea antes de añadir el icono. Los scripts, los metadatos del editor y el HTML incrustado se omiten. Los archivos se procesan en tu navegador.
