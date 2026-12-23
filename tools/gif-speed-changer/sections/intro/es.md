## Cómo acelerar o ralentizar un GIF

Abre un GIF animado o prueba la pelota rebotando. Elige una velocidad o mueve el control. Selecciona **Reproducir** para previsualizar el resultado. Al cambiar la velocidad se detiene la vista previa para que puedas empezar desde el primer fotograma. A 1× puedes comprobar el original. Descarga el nuevo GIF cuando el tiempo sea adecuado.

Usa 0,5× para dar más tiempo a leer una grabación de pantalla. Una animación de tres segundos durará unos seis. A 2× durará aproximadamente 1,5 segundos. Los tiempos mostrados corresponden a una pasada, independientemente de cuántas veces se repita el GIF.

## ¿Por qué puede diferir la duración del valor previsto?

GIF almacena los retardos en pasos de 10 ms. La herramienta divide el retardo de cada fotograma por la velocidad, aplica los límites y redondea el total acumulado a los 10 ms más cercanos. Así distribuye el redondeo entre los fotogramas. A 2×, dos fotogramas consecutivos de 50 ms al principio pasan a 30 ms y 20 ms, conservando el total de 50 ms.

Muchos navegadores reproducen durante unos 100 ms los fotogramas sin retardo o con uno inferior a 20 ms. Esta herramienta usa esa estimación para dichos fotogramas. Los retardos ajustados permanecen entre 20 ms y 655,35 segundos. Un GIF que ya esté a 20 ms por fotograma no puede reproducirse más rápido aquí. La reproducción real puede variar según el visor.

## ¿Qué permanece en el archivo?

La herramienta cambia el tiempo sin volver a codificar las imágenes. El orden de los fotogramas, las dimensiones, los colores, la transparencia, los ajustes de repetición y los metadatos integrados permanecen intactos. El tamaño suele cambiar poco. Para reducirlo, usa el [compresor de GIF](/es/tools/gif-compressor/) o [cambia el tamaño del GIF](/es/tools/gif-resizer/).

El procesamiento se realiza en este navegador. Elige un GIF animado de hasta 25 MB y 500 fotogramas. Cada lado puede tener hasta 4096 píxeles. El ancho multiplicado por el alto y por el número de fotogramas no debe superar 100 millones de píxeles.
