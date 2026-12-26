## Convertir coordenadas a Geohash

Introduce primero la latitud y después la longitud en grados decimales. Por ejemplo, `42.6, -5.6` produce `ezs42` con cinco caracteres. Si usas comas decimales, introduce `42,6; -5,6`. Para coordenadas en grados, minutos y segundos, usa primero el [convertidor de latitud y longitud](/es/tools/dms-coordinate-converter/).

Para decodificar un Geohash, pega el código y copia el centro o una de las esquinas. Los pares de coordenadas siempre siguen el orden **latitud, longitud**. GeoJSON usa el orden inverso. Todas las conversiones se realizan en tu navegador sin enviar coordenadas a un servicio de mapas.

## ¿Por qué es diferente el punto decodificado?

Un Geohash identifica una celda rectangular de una cuadrícula. Al decodificar `ezs42` se obtiene su centro en `42.60498046875, -5.60302734375`. Todos los puntos de la celda comparten el mismo código, por lo que no se puede recuperar el punto original solo a partir del código. Las esquinas suroeste y noreste describen el rectángulo delimitador.

## ¿Cómo afecta la longitud a la precisión?

Geohash divide alternativamente la longitud y la latitud, empezando por la longitud. Cada carácter codifica cinco decisiones y divide la celda anterior en 32 celdas menores. Un código más corto indica una celda superior más grande. El tamaño mostrado estima la anchura en la latitud del centro y la altura a lo largo de un meridiano mediante un modelo esférico de la Tierra. Las celdas se estrechan hacia los polos.

Puntos cercanos pueden quedar a lados opuestos de un límite de la cuadrícula y tener prefijos muy distintos. Para medir una distancia, usa la [calculadora de distancia GPS](/es/tools/latitude-longitude-distance-calculator/) con las coordenadas originales.
