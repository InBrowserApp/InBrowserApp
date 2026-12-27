## Introducir una lista de masas puntuales

Pega las columnas de una hoja de cálculo sin el encabezado. Empieza cada fila con una masa positiva. Usa `m x` para una recta, `m x y` para un plano o `m x y z` para el espacio. El número de columnas determina la dimensión. Se admiten coordenadas negativas. Omite los símbolos de unidades y los separadores de miles.

Mide todas las posiciones desde el mismo origen. Por ejemplo, si las masas están en kilogramos y las posiciones en centímetros, la masa total estará en kilogramos y las coordenadas del centro en centímetros. Para incluir una pieza extensa, usa su propio centro de masas como posición.

## Fórmula del centro de masas y ejemplo

Cada coordenada es una [media ponderada](../weighted-average-calculator/) que usa la masa como peso. Para la coordenada x, `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Repite el cálculo para y y z si están presentes.

Coloca 2 kg en (0, 0), 1 kg en (6, 0) y 3 kg en (0, 4). La masa total es 6 kg. La coordenada x es `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. La coordenada y es `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. El centro está en **(1, 2)**, aunque no hay masa en ese punto.

## ¿Es lo mismo el centro de gravedad?

En un campo gravitatorio uniforme, el centro de gravedad coincide con el centro de masas. Para dos masas iguales se encuentra en el [punto medio](../distance-and-midpoint-calculator/). Para masas desiguales está más cerca de la mayor.

Para encontrar el punto de equilibrio de una viga, introduce cada carga y su posición con signo a lo largo de la viga. Incluye la propia viga si su masa importa. La [calculadora de momento de fuerza](../torque-calculator/) te ayuda a comprobar el efecto de giro de una fuerza respecto a un punto de apoyo.
