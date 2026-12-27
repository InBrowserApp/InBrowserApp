## Igualar la sensibilidad entre juegos

Elige tu juego actual e introduce la sensibilidad y el DPI del ratón. Deja vacío el nuevo DPI para mantener el mismo ajuste. Los resultados muestran la sensibilidad de cada juego con el DPI elegido. Los valores copiados usan un punto decimal, aunque el navegador muestre una coma.

Por ejemplo, a 800 DPI, una sensibilidad de `0.33` en VALORANT equivale a `1.05` en Counter-Strike 2 (CS2) y a `3.5` en Overwatch 2. En los tres casos, una vuelta completa requiere unos 49,48 cm de movimiento. Al pasar a 1600 DPI, el ajuste de CS2 se reduce a la mitad: `0.525`.

## Cómo medir los cm/360°

En una zona de práctica, apunta a una referencia fija sin usar el zoom. Marca la posición del ratón, muévelo horizontalmente hasta volver al mismo punto tras una vuelta completa y mide el recorrido en centímetros. Elige la opción de distancia medida e introduce esa distancia y el DPI que usarás. También funciona si tu juego de origen no aparece en la lista.

## Por qué un mismo eDPI puede sentirse diferente

El yaw es el ángulo horizontal en grados por unidad de movimiento del ratón con sensibilidad 1. Los valores predeterminados usados aquí son `0.07` para VALORANT, `0.0066` para Overwatch 2 y `0.022` para CS2, Apex Legends y Team Fortress 2 (TF2). Como una pulgada equivale a 2,54 cm, la fórmula es `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)`. La [calculadora de eDPI](../edpi-calculator/) compara ajustes dentro de un mismo juego, donde el yaw es constante.

Estas estimaciones suponen una entrada lineal y la escala horizontal predeterminada. La aceleración del ratón, un yaw personalizado y apuntar con la mira pueden alterar el resultado. Un [campo de visión](../gaming-fov-calculator/) diferente cambia la velocidad aparente de la escena. Si el juego redondea o limita el ajuste, usa el valor disponible más cercano y comprueba una vuelta completa en la práctica.
