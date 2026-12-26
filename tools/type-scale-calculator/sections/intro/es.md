## Cómo crear una escala tipográfica para la web

Parte del tamaño del texto de los párrafos. Prueba un factor de 1,125 para que las etiquetas y los párrafos se diferencien poco, o de 1,25 para dar más contraste a los títulos. Elige cuántos niveles quieres por encima y por debajo de la base. Escribe un título real y compáralo en cada tamaño con las fuentes disponibles en tu navegador.

## Cómo se calcula cada nivel

Al subir un nivel se multiplica el tamaño por el factor y al bajar se divide por él. La fórmula es `size = base × ratio^step`. Con una base de 16 px y un factor de 1,25, los dos niveles superiores miden 20 px y 25 px. El inferior mide 12,8 px. Comprueba que los tamaños pequeños resulten legibles con el zoom previsto.

## Cómo usar las variables CSS

El tamaño de fuente del elemento raíz html puede diferir del tamaño base del texto. Con una raíz de 16 px, 20 px equivalen a `1.25rem`. Si la raíz pasa a 20 px, esos mismos 20 px equivalen a `1rem`. Compara valores sueltos con el [Conversor de PX, REM y EM](../px-rem-em-converter/).

Pega el bloque `:root` en tu hoja de estilos. Usa `font-size: var(--step-0);` para el cuerpo del texto y `font-size: var(--step-2);` para un título si la escala incluye ese nivel. Los niveles negativos tienen nombres como `--step--1`. Las variables dejan intacto el tamaño de la raíz. Para que un título crezca con el ancho de la ventana, interpola entre dos tamaños con la [Calculadora de clamp() en CSS](../css-clamp-calculator/).
