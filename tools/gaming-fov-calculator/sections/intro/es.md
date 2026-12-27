## Convertir el FOV horizontal y vertical

El campo de visión (FOV) indica cuánto del mundo del juego cabe en pantalla. El ángulo horizontal va del borde izquierdo al derecho y el vertical, del superior al inferior. Elige el ángulo que muestra tu juego, introduce los grados y la relación de aspecto de la ventana. Usa el otro ángulo para igualar la vista en un juego que mida el FOV en el otro eje.

En una pantalla 16:9, 90° horizontales equivalen a unos 58,72° verticales. A 3440 × 1440, esos mismos 90° dan unos 45,43° verticales. Introduce el ancho y el alto reales porque la etiqueta 21:9 solo aproxima esta proporción.

## Ajustar un monitor plano para sim racing

Selecciona la opción de monitor e indica la diagonal visible en pulgadas. En tu postura habitual de conducción, mide la distancia de los ojos al centro de la pantalla. Un monitor 16:9 de 27 pulgadas a 60 cm abarca unos 52,96° en horizontal y 31,30° en vertical. Al acercarte aumentan ambos ángulos. Comprueba las dimensiones con la [Calculadora de tamaño de pantalla y PPI](../screen-size-ppi-calculator/).

Los valores suponen una sola pantalla plana centrada frente a ti. Las pantallas curvas, los monitores laterales inclinados y los juegos con una proporción de referencia fija o un control sin grados requieren ajustes específicos. El FOV cambia lo que ves. Para ajustar el ratón, usa la [Calculadora de eDPI](../edpi-calculator/).

## Cómo se calculan los ángulos

En una cámara en perspectiva con píxeles cuadrados, el cociente de las tangentes de los dos semiángulos coincide con la relación de aspecto. Para el ángulo horizontal H y el vertical V se cumple `tan(H / 2) = tan(V / 2) × width / height`. Divide la mitad del ancho de la pantalla entre la distancia de visión y duplica el arcotangente del resultado para obtener H. Para V, utiliza la altura en lugar del ancho.
