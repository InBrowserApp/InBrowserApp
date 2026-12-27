## ¿Cuánta agua puede transportar un canal?

Elige **Calcular caudal** para estimar el caudal con un calado conocido. Elige **Calcular calado** para estimar el calado normal correspondiente a un caudal objetivo. Mide el calado verticalmente desde el fondo hasta la superficie del agua. Al cambiar de unidades se convierten las dimensiones y el caudal.

- Para un canal rectangular, introduce el ancho interior y fija el talud lateral en 0.
- Para una zanja trapezoidal cuyos lados avanzan 2 m en horizontal por cada 1 m de altura, introduce 2. Usa el ancho del fondo plano, sin incluir los taludes.
- Para un canal simétrico en V, fija el ancho de fondo en 0 e introduce un talud lateral positivo.

Introduce la pendiente longitudinal del fondo en porcentaje. Una caída de 1 m en 1.000 m equivale al 0,1 %. Usa la [calculadora de pendientes](../slope-calculator/) si conoces el desnivel y la distancia horizontal. Elige el n de Manning según el revestimiento real y su estado. La vegetación y los residuos aumentan la resistencia, por lo que un n mayor produce menos caudal para el mismo calado.

## Ejemplo de canal rectangular

Con un ancho de fondo de 2 m, un calado de 1 m y paredes verticales, el área de flujo es de 2 m². El fondo y las dos paredes mojadas dan un perímetro mojado de 4 m. La superficie libre queda excluida. El radio hidráulico es, por tanto, de 0,5 m. Con una pendiente del fondo del 0,1 % y n igual a 0,015, la velocidad media es de unos 1,328 m/s y el caudal de 2,656 m³/s.

## Ecuación de Manning y calado normal

Para un ancho de fondo b, un calado y y un talud lateral z, el área es `A = y(b + zy)` y el perímetro mojado es `P = b + 2y√(1 + z²)`. El radio hidráulico es `R = A/P`. Con la pendiente S expresada como decimal, las ecuaciones métricas son `V = R^(2/3) × √S / n` y `Q = AV`. Las medidas en pies se convierten a metros para el cálculo. La calculadora ajusta y hasta que el caudal calculado coincide con el objetivo.

Esta estimación supone que la pendiente de energía es igual a la pendiente del fondo. El remanso, las curvas y los cambios de sección pueden alterar el nivel del agua. Al comparar el calado con la altura de las márgenes, considera el resguardo por separado. Para una tubería llena con velocidad conocida, usa la [calculadora de caudal en tuberías](../pipe-flow-rate-calculator/).
