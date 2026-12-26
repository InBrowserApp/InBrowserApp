## ¿Cuánto puede enfriar el aire la evaporación?

La temperatura habitual del aire es la **temperatura de bulbo seco**. Al evaporarse en aire no saturado, el agua absorbe calor. La temperatura termodinámica de bulbo húmedo estima dónde terminaría ese enfriamiento si el aire alcanzara la saturación sin intercambiar calor con el entorno.

A **30 °C, 50 % de humedad relativa y 1013,25 hPa**, la temperatura de bulbo húmedo es de unos **22,0 °C (71,6 °F)**. La diferencia de 8,0 °C se llama depresión de bulbo húmedo e indica un límite ideal para el enfriamiento evaporativo directo. Los equipos reales suelen enfriar menos. Al 100 % de humedad relativa, ambas temperaturas coinciden.

## ¿Qué presión debo introducir?

Usa la presión de estación en el lugar de medición. Muchas aplicaciones meteorológicas muestran la presión corregida al nivel del mar, que puede ser demasiado alta en altitud. Un milibar equivale a un hectopascal (hPa). Multiplica los kilopascales por 10 para obtener hPa. A los mismos 30 °C y 50 % de humedad, una presión de 850 hPa reduce la estimación a unos 21,6 °C.

## Cómo funciona el cálculo

La calculadora usa ecuaciones psicrométricas de ASHRAE. La humedad relativa expresada como fracción multiplicada por la presión de vapor de saturación da la presión de vapor `e`. Con la presión total `P` en las mismas unidades, la razón de humedad es `W = 0.621945 × e / (P − e)` en kilogramos de vapor de agua por kilogramo de aire seco. Se muestra en gramos por kilogramo.

Para la temperatura `T` en °C, la entalpía del aire húmedo es `1.006T + W(2501 + 1.86T)` en kJ por kilogramo de aire seco. El cálculo estrecha el intervalo de temperatura hasta que el balance energético de saturación coincide con la razón de humedad introducida. Bajo cero utiliza hielo para la superficie húmeda. Si tanto el hielo como el agua dan una solución cerca del punto de congelación, la calculadora usa el resultado para agua líquida. Una mecha líquida puede dar otra lectura cerca del punto de congelación.

## Bulbo húmedo, punto de rocío y estrés térmico

El [punto de rocío](/es/tools/dew-point-calculator/) es la temperatura a la que el aire alcanza la saturación al enfriarse sin añadir humedad. El [índice de calor](/es/tools/heat-index-calculator/) estima cuánto calor se siente en aire húmedo a la sombra. Evaluar el estrés térmico con WBGT requiere otras mediciones, incluido el calor radiante. Este cálculo no determina un tiempo de exposición seguro.
