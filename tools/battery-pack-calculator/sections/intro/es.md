## ¿Qué significa 10S3P en un paquete de baterías?

El paquete tiene **10 grupos en serie** (10S), cada uno con **3 celdas en paralelo** (3P). Introduce la tensión nominal y la capacidad indicada de **una celda**. Usa la tensión nominal impresa en la celda o indicada en su ficha técnica. La tensión con carga completa es mayor.

Para una celda de 3,6 V y 3000 mAh (3 Ah), un paquete 10S3P tiene:

- **30 celdas** de 10 × 3.
- **36 V** de tensión nominal de 10 × 3,6 V.
- **9 Ah** de capacidad de 3 × 3 Ah.
- **324 Wh** de energía nominal de 36 V × 9 Ah.

## ¿Por qué comparar vatios-hora en lugar de amperios-hora?

Los grupos en serie suman tensión. Las celdas en paralelo suman capacidad en amperios-hora. Si las mismas 30 celdas se conectan como **5S6P**, los valores pasan a **18 V y 18 Ah**. La energía nominal sigue siendo **324 Wh**. El doble de amperios-hora a la mitad de tensión da la misma energía. Los paquetes no son intercambiables solo porque su energía coincida.

## ¿Cuánto durará el paquete?

Usa la [calculadora de autonomía de batería](../battery-runtime-calculator/) con los vatios-hora del paquete y la carga media en vatios. La energía utilizable depende de la temperatura, la edad, la tasa de descarga, la tensión de corte y las pérdidas de conversión.

Estos cálculos suponen celdas idénticas y emparejadas. Los valores por sí solos no determinan límites seguros de corriente, compatibilidad del cargador ni requisitos de protección.
