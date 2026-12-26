## Cómo crear un fondo CSS repetido

Elige un patrón y ajusta el espaciado. Para los puntos, cambia el diámetro; para una cuadrícula o rayas, cambia el grosor de línea. Usa los selectores de color o pega colores hexadecimales. Copia el CSS y coloca la declaración en una regla como `.card { … }`.

Por ejemplo, elige Cuadrícula, establece el espaciado en 24 px y el grosor en 1 px. El resultado parece papel cuadriculado, con una línea cada 24 píxeles CSS en ambas direcciones. Si duplicas el espaciado a 48 px, las líneas siguen igual de finas.

## ¿Cómo se repiten los patrones?

Un degradado radial crea un punto. Los puntos alternados usan dos capas desplazadas. Dos degradados lineales perpendiculares forman una cuadrícula. Las rayas se repiten a lo largo del eje del degradado, por lo que cambiar el ángulo también cambia su dirección. Un tablero de ajedrez usa un degradado cónico de cuatro cuadrantes. Un cuadrado de 16 px necesita una baldosa de 32 × 32 px para repetir ambos colores.

El navegador dibuja estos patrones sin descargar una imagen. La propiedad abreviada `background` sustituye los ajustes de fondo anteriores del mismo elemento. Para una transición continua de color, prueba el [generador de degradados CSS](../css-gradient-generator/).

## ¿Puedo colocar el patrón sobre una foto?

Elige un fondo transparente para dejar libres los espacios. La vista previa muestra el patrón sobre superficies claras y oscuras. Solo el patrón se incluye en el CSS. Para conservar una foto existente, coloca el patrón en un elemento independiente encima de ella.

Usa el [selector de color](../color-picker/) para igualar un color de marca. Para texto sobre un patrón, [comprueba el contraste](../color-contrast-checker/) con ambos colores. Una zona sólida detrás del texto puede ayudar cuando un color se parece demasiado al del texto.
