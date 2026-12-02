## Construye y prueba un circuito lógico digital

Este simulador de puertas lógicas en línea permite montar un circuito combinacional con interruptores de entrada, puertas lógicas e indicadores de salida. Funciona en el navegador y muestra el resultado cada vez que cambias una entrada o una conexión.

1. Abre un ejemplo o elige **Circuito en blanco**. Usa el selector de componentes para añadir un interruptor de entrada, un indicador de salida o una puerta lógica.
2. Selecciona el pin de salida a la derecha de un componente y después un pin de entrada a la izquierda de otro. Una salida puede alimentar varias entradas. Si conectas una fuente nueva a un pin ocupado, se sustituye el cable anterior.
3. Cambia los interruptores de entrada entre `0` y `1`. Los valores del tablero se actualizan al instante. Para quitar un cable, selecciona el pin de entrada al que está conectado y pulsa **Desconectar**. Usa **Deshacer** para recuperar una disposición o una conexión anterior.

## Prueba el semisumador y el sumador completo

Un semisumador suma dos bits, `A` y `B`. Una puerta XOR da el bit de suma `S` y una puerta AND da el bit de acarreo `C`. El ejemplo inicial parte de `A = 0` y `B = 1`, de modo que `S = 1` y `C = 0`. Pon las dos entradas a `1` para ver el resultado binario `10`. El bit de suma pasa a `0` y el de acarreo pasa a `1`.

El sumador completo añade una tercera entrada, el bit de acarreo de entrada `Cin`. Elige **Sumador completo** para ver cómo dos puertas XOR, dos puertas AND y una puerta OR combinan las tres entradas y producen `S` y `Cout`. Pon las tres entradas a `1` para obtener un bit de suma y un bit de acarreo de salida con valor `1`.

## Qué significan las puertas y las señales

- **AND** da `1` cuando ambas entradas están a nivel alto. **OR** da `1` cuando al menos una está a nivel alto.
- **XOR** da `1` cuando las dos entradas son distintas. **XNOR** da `1` cuando coinciden.
- **NOT** invierte su única entrada. **NAND** invierte el resultado de AND y **NOR**, el de OR.

Un guion (`–`) indica que la señal es desconocida. Busca algún pin de entrada sin conectar en los componentes anteriores. Algunas puertas pueden determinar su salida con una sola entrada, como AND cuando una entrada vale `0`. El simulador evalúa la lógica combinacional con propagación inmediata. Los bucles de realimentación se bloquean porque pueden depender del estado anterior.
