## Encuentra tu cuadrícula Maidenhead

Introduce primero la latitud y después la longitud en grados decimales. Por ejemplo, `41.7148, -72.727` da `FN31pr` con seis caracteres. Si usas comas decimales, separa las coordenadas con punto y coma: `41,7148; -72,727`. Convierte grados, minutos y segundos con el [conversor de coordenadas](../dms-coordinate-converter/).

Los radioaficionados usan localizadores Maidenhead, también llamados localizadores QTH, para intercambiar ubicaciones aproximadas en contactos y registros de concursos. Un localizador describe un área. Al introducir `fn31PR` se obtiene su centro, aproximadamente `41.7291667, -72.7083333`. El código no permite recuperar las coordenadas originales de la estación.

## ¿Qué precisión tiene un localizador?

Cada par codifica primero la longitud y luego la latitud. Más pares reducen el área y precisan la ubicación. Elige la precisión solicitada por el corresponsal o por las reglas del concurso.

- `FN` es un campo de 20° de longitud por 10° de latitud.
- `FN31` es una cuadrícula de 2° por 1°.
- `FN31pr` es una subcuadrícula de 5 por 2,5 minutos de arco.
- `FN31pr21` es una cuadrícula extendida de 30 por 15 segundos de arco.

La anchura en kilómetros disminuye hacia los polos. Un punto en un límite interior pertenece a la celda situada al norte o al este. Los límites exteriores +90° y +180° usan la última fila y columna.

## Distancia y rumbo entre cuadrículas

Introduce un segundo localizador para estimar la distancia superficial más corta sobre el elipsoide WGS 84. El rumbo inicial se mide en sentido horario desde el norte verdadero, partiendo del centro de la primera cuadrícula. Ambos extremos son centros de cuadrícula, incluso si introdujiste coordenadas. Por ello, cambiar la longitud del localizador puede cambiar la estimación.

Esta distancia no modela la propagación de radio. Para posiciones conocidas de estaciones, usa la [distancia entre coordenadas GPS](../latitude-longitude-distance-calculator/). Todos los cálculos se realizan localmente sin solicitar tu ubicación.
