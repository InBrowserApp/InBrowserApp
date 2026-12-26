## Cómo crear un cursor de Windows a partir de un PNG

Elige un PNG con fondo transparente. Para un puntero estándar, empieza con 32 × 32 píxeles; para un diseño más grande, prueba 48 o 64 píxeles. El convertidor centra toda la imagen en un cuadrado y añade relleno transparente al lado más corto. Si el puntero se ve muy pequeño, [recorta primero los márgenes vacíos](../transparent-image-trimmer/).

Selecciona la punta de la flecha o el centro de la cruz en la vista ampliada. Mueve el ratón sobre el área de prueba para comprobar la alineación y descarga el archivo `.cur` estático. La imagen permanece en tu navegador.

## ¿Dónde debe ir el punto de clic?

El punto de clic es el píxel que Windows utiliza para los clics. Las coordenadas comienzan en (0, 0), en la esquina superior izquierda. X aumenta hacia la derecha e Y hacia abajo. Por ejemplo, si la punta de una flecha está a cuatro píxeles del borde izquierdo y a dos del superior, establece X en 4 e Y en 2. En un cursor de 32 × 32 píxeles, cada coordenada va de 0 a 31.

## Cómo usar un archivo CUR en Windows

Guarda el archivo en una ubicación permanente. Pulsa **Win + R**, escribe `main.cpl` y abre la pestaña **Punteros**. Selecciona una función como **Selección normal**, elige **Examinar**, abre tu archivo CUR y haz clic en **Aplicar**. Windows puede cambiar el tamaño del puntero según la configuración de pantalla y accesibilidad.

Cambiar el nombre de un archivo PNG o ICO no añade un punto de clic. Usa el [convertidor de ICO](../image-to-ico/) para iconos de aplicaciones. Los punteros animados usan otro formato: ANI.
