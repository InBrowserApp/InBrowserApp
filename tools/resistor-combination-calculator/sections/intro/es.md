## Cómo obtener 250 Ω con resistencias normalizadas

Supongamos que un circuito necesita 250 Ω y tienes un kit E24. Introduce `250`, selecciona Ω y elige E24. La resistencia individual más cercana es **240 Ω**, un 4 % por debajo del objetivo. Dos componentes normalizados permiten obtener 250 Ω en cualquiera de las dos configuraciones.

- **En serie** — Conecta 120 Ω y 130 Ω uno detrás del otro. Sus resistencias suman 250 Ω.
- **En paralelo** — Conecta 300 Ω y 1,5 kΩ entre los mismos dos puntos. Multiplica las resistencias y divide por su suma: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

La calculadora encuentra la menor diferencia absoluta para cada configuración. Puedes usar dos componentes iguales. Si varias parejas empatan, favorece la pareja con menor diferencia entre sus valores. Para comprobar corrientes y caídas de tensión, usa el [laboratorio de circuitos de corriente continua](/es/tools/dc-circuit-lab/).

## ¿Qué serie de resistencias debo elegir?

Elige la serie que corresponda a tus componentes. E6, E12, E24 y E96 tienen 6, 12, 24 y 96 valores preferentes por década, respectivamente. Por ejemplo, E12 incluye 4,7 Ω, 47 Ω y 470 Ω. La búsqueda utiliza valores nominales normalizados de 1 Ω a 10 MΩ. Para identificar un componente, consulta su [código de colores](/es/tools/resistor-color-code-calculator/) o su [marcado SMD](/es/tools/smd-resistor-code-calculator/).

## ¿Qué significa el error porcentual?

Resta el objetivo a la resistencia equivalente, divide entre el objetivo y multiplica por 100. Un error negativo indica que el resultado es inferior; uno positivo, que es superior.

Un error del 0 % es exacto para los valores nominales indicados. La resistencia real varía con la tolerancia de fabricación y la temperatura. Comprueba la tolerancia necesaria y la potencia disipada en cada resistencia antes de elegir los componentes.
