## Elegir el ancho de una pista PCB

Introduce la corriente continua, el espesor del cobre y el aumento de temperatura permitido. Compara las capas externas e internas antes de enrutar una línea de alimentación. Para comprobar una pista existente, elige **Calcular corriente** e introduce su ancho mínimo en milímetros o mil. Un mil equivale a 0,001 pulgadas o 0,0254 mm.

Resta la temperatura ambiente de la temperatura deseada de la pista. Para una placa a 40 °C y una pista objetivo a 50 °C, introduce 10 °C. El peso del cobre se expresa en onzas por pie cuadrado. Los valores predefinidos usan 35 µm por oz/ft². Elige un espesor personalizado si el fabricante especifica otro valor final.

## Ejemplo para una pista de 2 A

Con 35 µm de cobre y un aumento de 10 °C, la estimación es **0,78144 mm** en una capa externa y **2,0329 mm** en una interna. El modelo supone que las pistas superficiales disipan el calor con mayor facilidad. Redondea el ancho hacia arriba a una cuadrícula de enrutado práctica y comprueba las zonas más estrechas en el [visor Gerber](../gerber-viewer/).

## Fórmula y límites

El ajuste convencional de IPC-2221 es `I = k × ΔT^0.44 × A^0.725`. La corriente I se expresa en amperios, ΔT en grados Celsius y la sección de cobre A en mil cuadrados. El coeficiente k es 0,048 para capas externas y 0,024 para internas. Para hallar el ancho, despeja el área y divídela por el espesor del cobre en mil.

La calculadora indica extrapolaciones por encima de 400 mil de ancho, 35 A en capas externas o 17,5 A en internas, fuera de 10–100 °C de aumento o de 0,5–3 oz/ft² de cobre. Incluso dentro de esos rangos, los planos cercanos, el flujo de aire, las vías y la construcción pueden cambiar la temperatura. Comprueba los diseños críticos con IPC-2152 y prueba la placa real.

Esta estimación térmica no fija una caída de tensión admisible. Las pistas largas pueden necesitar más cobre. Usa la [ley de Ohm](../ohms-law-calculator/) para comprobar la caída con una resistencia conocida.
