## Trazar un círculo de taladros

El diámetro del círculo de taladros (PCD) es el diámetro del círculo que pasa por los **centros** de los agujeros. El diámetro exterior de una brida puede ser mucho mayor. Introduce el PCD y el número de agujeros equidistantes y ajusta las coordenadas del centro al origen del plano.

El primer ángulo se mide desde el eje X positivo hacia el eje Y positivo. Usa 0° para el agujero de la derecha o 90° para el superior. Cambiar el sentido de numeración mantiene fijo el primer agujero. La tabla indica siempre los ángulos en sentido antihorario desde el eje X positivo.

## Calcular el PCD a partir de agujeros vecinos

Mide la distancia recta entre dos centros vecinos, no el arco del borde. Si los agujeros tienen el mismo diámetro, mide entre los dos bordes exteriores sobre la línea de centros y resta un diámetro de agujero. También funciona con un número impar de agujeros.

Para N agujeros, el paso angular es 360° / N. La distancia entre centros vecinos es PCD × sin(180° / N). Divide esa distancia por el mismo seno para obtener el PCD. Seis agujeros separados 50 mm dan un PCD de 100 mm y un paso de 60°.

## Comprobar las coordenadas antes del mecanizado

Para un ángulo θ y un radio R = PCD / 2, suma R × cos(θ) al centro X y R × sin(θ) al centro Y. Con el ejemplo anterior centrado en (0; 0), los dos primeros agujeros a 0° y 60° están en (50; 0) y aproximadamente (25; 43,30127) mm.

Copia la tabla o guárdala como CSV. Si indicas el diámetro del agujero, el DXF contiene solo los círculos de los agujeros en las unidades elegidas. Examínalo en el [visor DXF](../dxf-viewer/) y comprueba la escala, las distancias al borde y las holguras con el plano. La calculadora no dimensiona los elementos de fijación ni comprueba la capacidad de carga. Usa la [calculadora de círculos](../circle-calculator/) para el perímetro y el área.
