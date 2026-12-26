## Crear un panel de vidrio esmerilado con CSS

Elige un tono claro u oscuro y ajusta el desenfoque y la opacidad sobre la imagen de ejemplo o una foto de tu dispositivo. Para una tarjeta sobre una foto con mucho detalle, prueba 16 px de desenfoque y un 60 % de opacidad del tono. Al aumentar la opacidad se oculta más el fondo. Al 100 %, el panel es sólido y el desenfoque no produce ningún cambio visible.

Copia el CSS en tu hoja de estilos y añade `class="glass-panel"` a una tarjeta o barra de navegación. Define el relleno y la distribución en tus propios estilos. Coloca una foto o un [degradado CSS](/es/tools/css-gradient-generator/) detrás del panel. La imagen de vista previa permanece en tu navegador y no forma parte del CSS copiado.

## ¿Por qué el texto es nítido y el fondo está desenfocado?

La propiedad `backdrop-filter` modifica los píxeles situados detrás del panel. Un fondo translúcido deja que se vean, mientras que el texto y los iconos del panel permanecen nítidos. Aplicar `opacity` al elemento completo también atenuaría su contenido. Para desenfocar la propia imagen, usa el [generador de filtros CSS](/es/tools/css-filter-generator/).

Un color uniforme no tiene detalles que desenfocar. Si no aparece el efecto, comprueba que el panel se superponga al fondo y que un elemento padre con opacidad o filtro propios no limite el área de fondo. El desenfoque es un efecto visual y no oculta de forma segura contenido sensible.

## Comprobar la alternativa y el contraste del texto

La regla comienza con un fondo sólido. Los navegadores compatibles con filtros de fondo aplican el efecto de vidrio, salvo que una preferencia compatible de transparencia reducida solicite un panel sólido. Activa la vista previa sólida para comparar las dos versiones sin cambiar el código.

Comprueba la legibilidad sobre las zonas más claras y más oscuras, especialmente si el panel se mueve al desplazarse. Para texto normal, busca una relación de contraste de al menos 4,5 a 1. Toma una muestra del fondo renderizado detrás del texto y compruébala con el [verificador de contraste de colores](/es/tools/color-contrast-checker/).
