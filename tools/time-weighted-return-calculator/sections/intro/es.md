## Cómo calcular la rentabilidad ponderada por tiempo

La rentabilidad ponderada por tiempo (TWR o TWRR) mide la evolución de una cartera neutralizando el efecto de las aportaciones y retiradas. Divide el periodo de inversión en cada flujo de caja externo. Para cada intervalo, divide el valor justo antes del flujo entre el valor inicial. Multiplica los factores de crecimiento y resta 1. Este método se llama encadenamiento geométrico.

Introduce el saldo inicial por separado. Pega dos columnas en orden cronológico, sin encabezados ni separadores de miles. La primera contiene el valor de la cartera **justo antes** de cada movimiento. La segunda indica el importe aportado o retirado. Una aportación aumenta el valor inicial del siguiente intervalo y una retirada lo reduce. Incluye la valoración final con un flujo de 0 si no hay movimiento al cierre.

## Ejemplo con una aportación y una retirada

Parte de **1000** y usa la misma moneda en todas las filas. Introduce estos datos.

```text
1100 900
1900 -400
1650 0
```

- La cartera sube a 1100, con una rentabilidad del 10 %. Una aportación de 900 eleva el saldo a 2000.
- La cartera baja a 1900, con una rentabilidad del −5 %. Al retirar 400 quedan 1500.
- El valor final es de 1650, con una rentabilidad del 10 % en el último intervalo.

La rentabilidad acumulada es `1,10 × 0,95 × 1,10 − 1 = 14,95 %`. La ganancia de la inversión en unidades monetarias es `1650 − 1000 − (900 − 400) = 150`. La calculadora multiplica los factores antes de redondear.

## ¿Qué rentabilidad conviene comparar?

Compara la TWR con un índice de referencia para las mismas fechas y con el mismo tratamiento de comisiones y dividendos. Los dividendos reinvertidos y las operaciones dentro de la cuenta son movimientos internos. Si una distribución sale de la cuenta, regístrala como retirada e incluye su importe en la valoración justo anterior al pago.

El resultado abarca todo el periodo y no está anualizado. Si solo tienes las fechas e importes de los flujos y el valor final, usa la [calculadora de XIRR](/es/tools/xirr-calculator/) para obtener la rentabilidad anualizada ponderada por dinero. Los extractos mensuales no bastan para calcular la TWR exacta si hay flujos entre valoraciones. Sin flujos externos, la [calculadora de CAGR](/es/tools/cagr-calculator/) permite anualizar el crecimiento entre dos valores.
