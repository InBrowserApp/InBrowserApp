## ¿Cómo convierto 4–20 mA a un valor de proceso?

Introduce los valores configurados a 4 mA y 20 mA en un transmisor lineal. Selecciona la magnitud conocida e introduce su lectura. Las otras dos se actualizan de inmediato. La unidad opcional etiqueta la lectura y los cinco puntos de calibración. Cambiar la etiqueta no convierte unidades.

Para un transmisor de temperatura configurado a −50 °C con 4 mA y 150 °C con 20 mA, una medida de 12 mA está a mitad de escala. La temperatura es 50 °C. Aquí 4 mA representa el inicio del rango aunque la temperatura sea inferior a cero.

## ¿Cómo encuentro la corriente esperada?

El intervalo de corriente es 16 mA. Con `A` y `B` como valores a 4 y 20 mA, la fracción de escala es `f = (I − 4) / 16` para corriente en mA. El valor de proceso es `A + f × (B − A)`. Para calcular desde una lectura `x`, usa `f = (x − A) / (B − A)` e `I = 4 + 16 × f`.

En el ejemplo, 100 °C es el 75 % de la escala, por lo que se esperan 16 mA. También funcionan rangos descendentes. Con 10 bar a 4 mA y 0 bar a 20 mA, 8 mA dan 7,5 bar.

## Comprobar un transmisor o entrada de PLC

Copia la tabla para comparar las lecturas esperadas a 4, 8, 12, 16 y 20 mA con la pantalla o el PLC. Si mides tensión en una resistencia conocida, usa primero la [ley de Ohm](/es/tools/ohms-law-calculator/). Por ejemplo, 3 V en 250 Ω dan 12 mA.

Los valores fuera de escala se extrapolan. Un dispositivo puede limitar su salida o indicar un fallo. Consulta su documentación antes de interpretarlos. El cálculo supone una señal lineal. En una señal de presión diferencial que aún necesita extracción de raíz cuadrada, el porcentaje de presión no es el porcentaje de caudal. Para otros rangos lineales usa la [interpolación lineal](/es/tools/linear-interpolation-calculator/).
