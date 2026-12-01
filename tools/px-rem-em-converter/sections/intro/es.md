## Convierte entre px, rem y em

Edita cualquiera de los tres campos para convertir los otros dos. Ajusta los tamaños de fuente de referencia para que coincidan con los de tu hoja de estilos. El último valor que editaste se mantiene al cambiar un tamaño de referencia. Usa el botón de copia junto a un resultado para obtener una longitud CSS como `1.5rem`.

## Usa el tamaño de fuente raíz para rem

En la mayoría de las declaraciones CSS, `rem` es relativo al tamaño de fuente del elemento raíz, que suele ser `html`. Con un tamaño de fuente raíz de `16px`, `1rem` equivale a `16px` y `24px` equivalen a `1.5rem`. Introduce en el campo raíz el tamaño de fuente calculado que usa tu página.

## Elige el tamaño de fuente adecuado para em

Si defines `font-size` en `em`, usa el tamaño de fuente heredado como referencia. Para propiedades como `padding` o `margin`, usa el tamaño de fuente calculado del propio elemento. Con una referencia de `20px`, `1.2em` equivale a `24px`. Los tamaños de referencia de em y rem pueden ser distintos en un mismo diseño.

## Comprueba la fórmula de conversión

Para convertir desde píxeles, divide por el tamaño de referencia correspondiente. Para volver a píxeles, multiplica por ese tamaño. Por ejemplo, una longitud de `24px` se convierte en `1.5rem` con un tamaño raíz de `16px` y en `1.2em` con un tamaño de referencia de `20px`. Aquí, `px` representa un píxel CSS. Puedes usar longitudes fraccionarias y con signo cuando la propiedad CSS lo permita.
