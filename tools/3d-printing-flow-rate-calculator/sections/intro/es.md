## ¿Cuánto plástico se extruye por segundo?

Usa el ancho de línea del laminador, que puede diferir del diámetro de la boquilla. Indica la altura de capa y la velocidad al imprimir una línea en mm/s. Los desplazamientos sin extrusión no cuentan. El flujo volumétrico en mm³/s mide el volumen de plástico fundido que sale cada segundo. Con un multiplicador de extrusión del 100 %, el laminador usa el volumen nominal. Cambiar ese porcentaje modifica la cantidad extruida.

Para una sección rectangular, multiplica el ancho por la altura y luego el área por la velocidad. Con 0,45 mm de ancho, 0,2 mm de altura y 100 mm/s, el área es de 0,09 mm² y el flujo necesario es de 9 mm³/s.

## Calcular la velocidad máxima del hotend

Divide el límite de flujo medido entre el área. Con las mismas dimensiones, 12 mm³/s permiten unos 133,33 mm/s. En el modelo rectangular, duplicar solo la altura de capa reduce esa velocidad a la mitad. Comprueba por separado las líneas de relleno más anchas y las primeras capas más gruesas.

El límite es un ejemplo. Haz pruebas con la boquilla, el filamento y la temperatura reales y deja margen para una extrusión uniforme. La aceleración, la refrigeración y los recorridos cortos pueden reducir la velocidad real. Revisa las trayectorias del laminado en el [Visor de código G](../gcode-viewer/) o comprueba la bobina con la [Calculadora de filamento restante](../remaining-filament-calculator/).

## Cuándo usar extremos redondeados

Algunos laminadores representan la sección de una línea aplastada contra la capa anterior como un rectángulo con un semicírculo a cada lado. Para un ancho w y una altura h, el área es `(w − h) × h + π × h² / 4`. El ejemplo da unos 8,14 mm³/s. Elige el modelo de tu laminador. Un hilo que forma un puente en el aire tiene otra sección.
