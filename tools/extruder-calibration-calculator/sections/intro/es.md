## Cómo medir el avance del filamento

Tras cambiar un engranaje de arrastre o el extrusor, comprueba cuánto filamento introduce la impresora al solicitar una longitud conocida. Lee los pasos E por mm actuales en Marlin o `rotation_distance` en la configuración del extrusor de Klipper. Mantén la relación de engranajes y el micropaso sin cambios durante la prueba.

Sigue el procedimiento de tu impresora para avanzar lentamente. Marca el filamento lo bastante lejos de la entrada del extrusor para que siga visible. Mide desde la entrada hasta la marca antes y después del avance. Si ya conoces la longitud desplazada, elige longitud real. Mide el filamento entrante y no el hilo que sale de la boquilla.

Por ejemplo, solicita 100 mm. Si la marca pasa de 120 mm a 24 mm, el avance real es `120 − 24 = 96 mm`. Faltan 4 mm, un 4 % de lo solicitado.

## Por qué Marlin y Klipper corrigen en sentidos opuestos

- **Marlin** guarda los pasos necesarios por milímetro. Multiplica el valor actual por el avance solicitado dividido entre el real. En el ejemplo, `93 × 100 / 96 = 96.875` pasos por mm.
- **Klipper** usa el recorrido por vuelta. Multiplica el valor actual por el avance real dividido entre el solicitado. Aquí `22.68 × 96 / 100 = 21.7728`. Redondeado a tres decimales, el nuevo valor es `21.773`.

La calculadora copia solo el número con punto decimal y nunca se conecta a la impresora. Sigue la documentación del firmware para aplicar el ajuste y repetir la prueba. Consulta la [guía de distancia de rotación de Klipper](https://www.klipper3d.org/Rotation_Distance.html).

## Cuándo repetir la medición

Si las medidas varían entre pruebas, comprueba si patinan los engranajes, si la bobina ofrece resistencia o si hay una obstrucción parcial antes de ajustar la calibración. Un avance constante puede producir impresiones deficientes si el multiplicador de flujo del laminador es incorrecto o el hotend no funde con suficiente rapidez. Comprueba el [caudal volumétrico](/es/tools/3d-printing-flow-rate-calculator/) por separado. Para la próxima impresión, [estima el filamento restante](/es/tools/remaining-filament-calculator/).
