## Cómo comprobar los botones del ratón y el doble clic

Mueve el puntero al área de prueba. Pulsa y suelta los botones izquierdo, derecho y central; luego prueba los botones laterales Atrás y Adelante si tu ratón los tiene. Cada botón se ilumina mientras está pulsado y registra una pulsación al presionarlo. Haz doble clic con el botón principal para comprobar si el navegador reconoce dos pulsaciones como un doble clic.

## Cómo comprobar la rueda de desplazamiento

Desplázate hacia arriba y hacia abajo en el área de prueba. Usa una rueda inclinable o un gesto de dos dedos en el panel táctil para comprobar el desplazamiento horizontal. El último desplazamiento muestra ambos ejes y la unidad indicada por el navegador. Puede indicar píxeles, líneas o páginas, según el dispositivo y su configuración.

## Cómo comprobar el arrastre y el movimiento del puntero

Mueve el puntero en círculo o traza una línea lentamente para examinar su recorrido reciente. Mantén pulsado un botón del ratón, mueve el puntero y suéltalo para comprobar el arrastre. La distancia indica cuánto se alejó el puntero del punto de partida durante ese arrastre, en píxeles CSS. Usa **Restablecer** para borrar el recorrido y los contadores y empezar una nueva comparación.

## Cómo estimar la tasa de sondeo del ratón

Selecciona **Medir tasa de sondeo** y mueve el ratón sin parar por la zona de prueba durante unos tres segundos. El resultado indica la frecuencia observada en hercios (Hz), es decir, actualizaciones por segundo. Las pausas largas entre movimientos quedan fuera de la medición. **Restablecer** borra la tasa junto con las demás mediciones.

La prueba utiliza las actualizaciones brutas del puntero cuando están disponibles. Si no lo están, usa los eventos de movimiento del puntero. Cuando el navegador proporciona las muestras individuales de un evento agrupado, la prueba cuenta cada muestra. La medición refleja las actualizaciones que llegan a esta página. La agrupación de eventos en el navegador, la planificación de tareas del sistema operativo y la frecuencia de actualización de la pantalla pueden afectar al resultado.

## ¿Por qué no se registra un botón?

El software del ratón, la configuración de accesibilidad, el sistema operativo o el navegador pueden reasignar o reservar algunos botones. El doble clic depende del intervalo entre clics configurado en el sistema. La prueba refleja los eventos que llegan a esta página; si un control se comporta de forma inesperada, compara también los resultados con otro ratón u otro navegador. Puedes comprobar otros dispositivos de entrada con el [Comprobador de teclado](../keyboard-tester/) y el [Comprobador de gamepad](../gamepad-tester/).
