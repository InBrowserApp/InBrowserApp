## Redondea las esquinas de una tarjeta o botón

Empieza con un preajuste y mueve un deslizador o selecciónalo y usa las flechas. Desvincula las esquinas para editarlas por separado. La vista previa usa el mismo valor de `border-radius` que copias. Pega la declaración dentro de una regla CSS del elemento. Un borde visible es opcional.

Usa `24px` para un radio fijo. Para un botón tipo píldora, usa un radio en píxeles de al menos la mitad de la altura del botón. Si el botón es más ancho que alto, el navegador reduce los radios excesivos hasta formar semicírculos en los extremos. En cambio, `50%` produce una elipse en un rectángulo y un círculo en un cuadrado.

## Cómo leer la forma abreviada de border-radius

Los cuatro valores siguen el sentido de las agujas del reloj desde la esquina superior izquierda, independientemente de la dirección del texto. El generador abrevia los valores repetidos cuando es posible.

- `border-radius: 24px;` redondea las cuatro esquinas por igual.
- `border-radius: 40px 0;` redondea las esquinas superior izquierda e inferior derecha y deja las otras dos rectas.
- `border-radius: 8px 16px 24px;` usa 16 píxeles tanto para la esquina superior derecha como para la inferior izquierda.

## Cuándo usar una barra

Separa los radios horizontal y vertical para dibujar esquinas elípticas. En `border-radius: 30% / 15%;` cada curva ocupa el 30 % del ancho de la caja y el 15 % de su altura. Cada lado de la barra sigue el mismo orden de esquinas. Cambiar de unidad conserva los números y cambia su significado.

Si dos curvas se superponen en un borde, el navegador reduce todos los radios por el mismo factor. Comprueba la forma con las dimensiones reales del elemento, especialmente si usas porcentajes. Para dar estilo a la misma tarjeta, prueba el [generador CSS de sombras](/es/tools/css-box-shadow-generator/) o el [generador CSS de degradados](/es/tools/css-gradient-generator/).
