## ¿Cómo creo una rosa de los vientos a partir de una hoja de cálculo?

Pega una observación por línea, primero la dirección del viento y después la velocidad. La fila `270;4` indica viento del oeste (W) a una velocidad de 4 en la unidad elegida. Tanto 0° como 360° indican el norte. Si tus datos indican hacia dónde sopla el viento, suma 180° y resta 360° si el resultado es igual o superior a 360°.

Elige la unidad de tus datos e introduce los umbrales en esa misma unidad. Al cambiar la etiqueta, los números no se convierten. Para que los porcentajes representen proporciones de tiempo, usa observaciones a intervalos regulares. Cada fila pesa lo mismo, por lo que los periodos con mediciones más frecuentes influyen más.

## ¿Cómo interpreto las direcciones y los intervalos de velocidad?

Cada brazo apunta en la dirección de la que venía el viento. Su longitud indica la frecuencia del viento de ese sector. Los segmentos de colores dividen el brazo por intervalos de velocidad, con las velocidades más bajas cerca del centro. Usa la separación entre anillos para leer los porcentajes.

Con ocho sectores, el norte abarca de 337,5° a 360° y de 0° a 22,5° sin incluir este último valor. Los 22,5° exactos ya corresponden al noreste (NE). Con dieciséis sectores, cada uno abarca 22,5° y el primer límite en sentido horario desde el norte está en 11,25°.

## ¿Cómo afectan las calmas a los porcentajes?

En el ejemplo, las velocidades inferiores a 1 m/s cuentan como calma. El primer intervalo empieza en 1 m/s, el segundo en 3 m/s y el tercero en 6 m/s. Puedes ajustar estos umbrales. Una velocidad igual a un umbral pertenece al intervalo que empieza en ese valor. Si el umbral de calma es cero, solo la velocidad cero cuenta como calma. Escribe `;0` para registrar una calma sin dirección.

Con ocho sectores, cinco de las 20 observaciones son de viento del oeste, por lo que el brazo oeste alcanza el 25 %. Las dos calmas representan el 10 % y el conjunto de los brazos suma el 90 % restante. Descarga el CSV para comprobar los recuentos por intervalo de velocidad y la frecuencia de cada dirección.
