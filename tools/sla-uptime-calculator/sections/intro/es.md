## ¿Cuánto tiempo de inactividad permite una disponibilidad del 99,9 %?

Un acuerdo de nivel de servicio (SLA) puede prometer una disponibilidad del 99,9 %. Para un servicio continuo, queda el 0,1 % del período de medición para interrupciones. Esto equivale a **43 minutos y 12 segundos** en 30 días y **44 minutos y 38,4 segundos** en 31 días. Usa los días indicados en el acuerdo, incluidos 366 para un año bisiesto.

## Comprueba un incidente frente al objetivo

Elige un valor predefinido o introduce un porcentaje y el número de días. Para calcular la disponibilidad real, suma los minutos de interrupción y cuenta una sola vez los incidentes superpuestos. Por ejemplo, 45 minutos de inactividad en 30 días dan aproximadamente un 99,89583 % de disponibilidad, **1 minuto y 48 segundos por encima** del límite para un objetivo del 99,9 %.

- Inactividad permitida en minutos = días × 1.440 × (1 − porcentaje objetivo / 100).
- Disponibilidad real (%) = 100 × (1 − minutos de inactividad / minutos totales).

Suma las duraciones con la [calculadora de tiempo](../time-adder/). Divide los segundos entre 60 para convertirlos en minutos. Deja vacío el campo de inactividad para comparar objetivos sin registrar un incidente.

## ¿Qué cuenta como inactividad?

El cálculo supone cobertura continua las 24 horas. Comprueba cómo trata tu proveedor el mantenimiento programado, las interrupciones parciales y los períodos excluidos. Un acuerdo basado en solicitudes correctas requiere contar solicitudes. Para plazos que solo corren en horario laboral, usa la [calculadora de horas laborables](../business-hours-calculator/).
