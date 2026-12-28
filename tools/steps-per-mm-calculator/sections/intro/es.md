## ¿Cuántos pulsos de paso desplazan un eje 1 mm?

Usa los pasos completos del motor, el ajuste de micropasos del controlador y la distancia que recorre el carro por vuelta del motor. Divide los pulsos por vuelta entre ese recorrido para obtener los **pasos por milímetro**.

Un motor de 1,8° necesita `360 / 1.8 = 200` pasos completos por vuelta. Con micropasos de 1/16 de paso, el controlador envía `200 × 16 = 3200` pulsos por vuelta. Usa la subdivisión configurada para la entrada de pasos del controlador. La interpolación interna a una resolución mayor no cambia este número de pulsos.

## Correas dentadas y husillos

Para un eje de correa, multiplica la distancia entre dientes por el número de dientes de la **polea motriz**. Con un paso de 2 mm y 20 dientes, una vuelta desplaza la correa 40 mm. El ajuste es `3200 / 40 = 80` pasos/mm. Un pulso representa un recorrido nominal de 0,0125 mm o 12,5 µm.

Para un eje de husillo, introduce directamente el **avance** si la especificación indica el recorrido por vuelta. En caso contrario, multiplica el paso de rosca por el número de entradas. El paso es la distancia axial entre filetes contiguos. Cuenta las entradas independientes en el extremo del husillo. Un paso de 2 mm con cuatro entradas da `2 × 4 = 8 mm` por vuelta y `3200 / 8 = 400` pasos/mm. Usar 2 mm como avance daría un ajuste cuatro veces mayor.

## ¿Qué valor se introduce en el controlador?

Marlin y GRBL usan pasos por milímetro para ejes lineales. Klipper usa `rotation_distance` en milímetros y configura por separado los pasos del motor y los micropasos. En los ejemplos anteriores, la distancia es 40 para la correa y 8 para el husillo. Cambiar los micropasos modifica el número de pulsos, pero no el recorrido mecánico por vuelta.

Los cálculos suponen una polea o un husillo acoplados directamente y el mismo recorrido para el carro y la correa o la tuerca. Las reducciones y los sistemas de poleas móviles requieren sus relaciones de transmisión reales. La holgura, la flexión y la carga del motor pueden limitar la precisión de posicionamiento. Comprueba el montaje con un movimiento corto y lento donde el eje tenga espacio. Para el avance medido del filamento, usa la [calculadora de calibración del extrusor](/es/tools/extruder-calibration-calculator/).
