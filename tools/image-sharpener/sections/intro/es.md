## Cómo mejorar la nitidez de una imagen

Elige un PNG, JPEG o WebP estático. Empieza al 100 % y compara las vistas original y enfocada. Selecciona **Tamaño real** para examinar letras pequeñas, cabello o texturas. Desplázate para revisar distintas partes de una foto grande. La vista ajustada puede ocultar cambios pequeños.

Para un escaneo ligeramente borroso, prueba primero el 50 %. Aumenta la intensidad hasta distinguir los trazos. Si aparecen halos claros junto a letras oscuras, redúcela. Cada ajuste parte de los píxeles originales. La descarga siempre usa la intensidad seleccionada, incluso mientras comparas el original.

## ¿Qué hace una máscara de enfoque?

Una máscara de enfoque resta una copia suavizada del original y añade una fracción de esa diferencia a cada canal de color. Aquí la copia suavizada usa una vecindad ponderada de 3 × 3. Al 100 %, un valor de canal de 120 con media local de 110 pasa a 130. Al 50 % pasa a 125. Las zonas uniformes no cambian.

El enfoque aumenta el contraste local. También puede amplificar el ruido y los artefactos JPEG. No recupera detalles perdidos por un fuerte desenfoque de movimiento o un enfoque incorrecto. Para ajustar la luminosidad o el contraste general, prueba [brillo y contraste](/es/tools/image-brightness-contrast/).

## ¿Qué se guarda?

El PNG conserva las dimensiones decodificadas y la transparencia. Los píxeles vecinos transparentes contribuyen menos a la media local, por lo que sus colores ocultos no se filtran en los bordes. El navegador crea un archivo nuevo sin copiar los metadatos originales. El límite es de 12 megapíxeles y 8192 píxeles por lado. Para obtener un archivo más pequeño, [cambia el tamaño de la imagen](/es/tools/image-resizer/) antes de enfocarla.
