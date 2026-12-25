## Usar un SVG como fondo CSS

Pega un elemento `<svg>`, elige `background-image` y copia la declaración en una regla CSS. El conversor añade el espacio de nombres SVG si la raíz no lo tiene. La vista previa muestra la imagen original antes de que la página aplique tamaños o máscaras.

Prueba el icono de ejemplo en un botón. Define `background-repeat: no-repeat;`, `background-position: center;` y `background-size: 24px 24px;` para mostrar un único icono centrado. Conserva el `viewBox` del SVG para que se escale como corresponde.

## ¿Por qué contiene %23 la URL de datos?

Una URL de datos incorpora la imagen a la hoja de estilos. La parte posterior a `data:image/svg+xml,` es UTF-8 codificado en porcentaje. Un `#` literal inicia un fragmento de URL, por lo que un color como `#2563eb` se convierte en `%232563eb`. También se codifican las comillas y los saltos de línea. Usa **URL de datos** cuando solo necesites la URL, sin la propiedad CSS ni `url()`.

## Cambiar el color del icono con una máscara

Un SVG cargado como fondo es una imagen independiente y no hereda el color del texto circundante. Para un icono de un solo color, copia `mask-image` en un elemento con ancho y alto. Añade `background-color: currentColor;`, `mask-size: contain;` y `mask-repeat: no-repeat;`. Las zonas opacas muestran el color del elemento y las transparentes lo ocultan.

Los iconos pequeños y autónomos funcionan mejor. Es posible que las fuentes externas y las imágenes enlazadas no estén disponibles en modo imagen. La codificación no elimina scripts ni hace seguro insertar SVG no confiable en HTML. Usa el [optimizador de SVG](/es/tools/svg-optimizer/) para reducir el tamaño del código o el [convertidor de archivos a URI de datos](/es/tools/file-to-data-uri-converter/) para obtener una URL de archivo en Base64.
