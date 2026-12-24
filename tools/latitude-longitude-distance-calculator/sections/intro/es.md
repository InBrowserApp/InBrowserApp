## ¿Qué distancia hay entre dos coordenadas GPS?

Pega cada par en orden **latitud, longitud**, en grados decimales. El norte y el este son positivos. Usa un signo menos para el sur o el oeste. Por ejemplo, Londres está cerca de `51.5074, -0.1278`. Si usas comas decimales, separa los valores con punto y coma: `51,5074; -0,1278`. Para grados, minutos y segundos, usa primero el [conversor de coordenadas](/es/tools/dms-coordinate-converter/).

## Distancia en el elipsoide WGS 84

El cálculo sigue una ruta más corta sobre el elipsoide WGS 84, un modelo de la Tierra ligeramente achatado en los polos. El cálculo haversine usa una esfera, por lo que su resultado puede diferir. La distancia excluye altitud, terreno y desvíos por carretera. Las coordenadas permanecen en tu navegador.

De `0, 0` a `0, 1` por el ecuador, la distancia es de unos **111,319 km**. El rumbo inicial es **90°** y el punto medio es `0, 0.5`. Una milla internacional equivale a 1.609,344 metros y una milla náutica a 1.852 metros.

## Rumbo y punto medio geográfico

El rumbo inicial se mide en sentido horario desde el norte verdadero en el punto de partida. Puede cambiar a lo largo de la ruta. Intercambia los puntos para hallar el rumbo de regreso. En un polo, el rumbo usa como referencia la longitud introducida.

El punto medio está a mitad de camino sobre la superficie. Por ejemplo, de `0, 179` a `0, -179` está en el meridiano de 180°. Promediar las longitudes lo situaría en el lado opuesto de la Tierra. Para algunos pares, incluidos los antípodas, existen varias rutas más cortas.
