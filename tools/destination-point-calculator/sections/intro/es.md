## Encontrar coordenadas a partir de rumbo y distancia

Para proyectar un punto de una pista de geocaching o nota de campo, introduce primero la latitud inicial y luego la longitud. Usa grados decimales, por ejemplo `51.5074, -0.1278`. Si usas comas decimales, separa los números con punto y coma. Convierte primero los [grados, minutos y segundos](../dms-coordinate-converter/) si es necesario.

Introduce la dirección en sentido horario desde el norte verdadero. Un rumbo de 0° o 360° apunta al norte, 90° al este, 180° al sur y 270° al oeste. La lectura de una brújula magnética necesita corrección por declinación magnética local. Elige una unidad de distancia y copia el destino o úsalo como inicio del siguiente tramo. Las coordenadas permanecen en tu navegador.

## Cómo se calcula el punto final

El cálculo sigue una geodésica sobre el elipsoide WGS 84. Partir de `0, 0` y avanzar hacia el este 111319,49 m por el ecuador lleva aproximadamente a `0, 1`. Al cruzar el meridiano de 180°, la longitud cambia entre este y oeste.

El rumbo final es la dirección de viaje a la llegada. Puede diferir del inicial porque los meridianos convergen. El cálculo ignora carreteras, elevación y terreno. Para hallar la distancia superficial más corta y el rumbo inicial entre dos puntos conocidos, usa [distancia entre coordenadas GPS](../latitude-longitude-distance-calculator/).
