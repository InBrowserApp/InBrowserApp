## Convertir un Plus Code a coordenadas GPS

Un Plus Code, también llamado Open Location Code, identifica un área rectangular. Puede describir una entrada de entrega o punto de encuentro sin dirección postal. Pega un código completo con el signo más para obtener el centro y las dos esquinas. Las coordenadas permanecen en el navegador.

Por ejemplo, `8FVC2222+22` tiene su centro en `47.0000625, 8.0000625`. El primer número es la latitud y el segundo la longitud. Todos los puntos de la celda comparten código, así que no se puede recuperar la lectura GPS original.

## Cómo usar un Plus Code corto

Una dirección local puede mostrar solo `2222+22` seguido del nombre de un lugar. Introduce solo el código y un punto cercano como `47, 8` en este ejemplo. El conversor restaura el prefijo buscando la celda coincidente más cercana. No busca nombres de lugares.

El mismo código corto puede referirse a muchos lugares. Una referencia lejana puede producir un resultado incorrecto. Verifica las coordenadas y comparte el código completo si el destinatario está en otro lugar.

## Elegir la precisión

Para generar un código introduce latitud y longitud en grados decimales. Para grados, minutos y segundos usa primero el [convertidor de coordenadas](/es/tools/dms-coordinate-converter/). Con comas decimales introduce `47,0000625; 8,0000625`.

Los 10 caracteres predeterminados excluyen el signo más. La celda mide unos 14 metros de alto y hasta 14 de ancho en el ecuador. Un undécimo carácter la divide en cinco filas y cuatro columnas. Más dígitos no mejoran la precisión del sensor GPS. La [especificación Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) define hasta 15 caracteres significativos. Para otra cuadrícula usa el [convertidor Geohash](/es/tools/geohash-encoder-decoder/).
