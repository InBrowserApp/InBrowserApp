## ¿Cómo debe colocarse una viga rectangular?

Un rectángulo macizo de 50 mm de anchura y 100 mm de altura tiene un área de 5.000 mm². Su momento de inercia de área respecto al eje horizontal es de aproximadamente 4.166.667 mm⁴. Al colocarlo de lado, el área no cambia, pero el valor respecto al eje horizontal baja a unos 1.041.667 mm⁴. Con el mismo material, la viga colocada de canto tiene cuatro veces más rigidez a flexión respecto a ese eje.

Elige una sección transversal e introduce sus **dimensiones exteriores** en una misma unidad. Para un tubo, introduce el espesor de una pared. Para un perfil en I, utiliza la anchura completa del ala y la altura total, incluidas ambas alas. El dibujo muestra el eje x horizontal y el eje y vertical, ambos pasando por el centroide.

## Cómo calcular Ix e Iy

El momento de inercia de área pondera cada pequeña parte del área por el cuadrado de su distancia al eje. El material alejado del eje contribuye más. Esto explica por qué los perfiles en I tienen alas anchas. El resultado se expresa en unidades de longitud elevadas a la cuarta potencia. El momento de inercia de masa describe la resistencia a la aceleración angular y requiere datos de masa.

- Para una anchura b y una altura h, un rectángulo tiene `Ix = b h³ / 12` e `Iy = h b³ / 12`.
- Para un diámetro D, un círculo macizo tiene `Ix = Iy = π D⁴ / 64`.
- Para un tubo, resta la abertura centrada de la forma exterior. Resta dos veces el espesor de pared de cada dimensión exterior para obtener la abertura.
- Para una sección en I simétrica, resta las dos aberturas laterales del rectángulo que la contiene, teniendo en cuenta sus distancias al eje y.

## ¿Qué indica el módulo resistente?

Divide el momento de inercia de área por la distancia a la fibra más alejada. Para estas secciones simétricas, `Sx = 2 Ix / h` y `Sy = 2 Iy / b`. En un círculo, utiliza el diámetro para ambas dimensiones. En flexión elástica simple alrededor de un eje principal, la magnitud de la tensión máxima de flexión es `|M| / S`. Un momento en N·mm dividido por un módulo en mm³ da N/mm², equivalente a MPa.

Usa la [calculadora de reacciones de vigas](../beam-reaction-calculator/) para obtener las fuerzas de apoyo antes de calcular los momentos flectores. Para perfiles laminados reales, consulta las tablas del fabricante para conocer los radios y redondeos. La geometría por sí sola no permite determinar una carga segura.
