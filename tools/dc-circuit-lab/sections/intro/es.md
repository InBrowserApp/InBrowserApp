## Calcula la corriente, la caída de tensión y la potencia en un circuito de corriente continua

Elige **En serie**, **En paralelo** o **Mixta**. Después, ajusta la tensión de la fuente y los valores de `R1`, `R2` y `R3`. Selecciona `Ω`, `kΩ` o `MΩ` para cada resistor. El esquema y las mediciones se actualizan al editar los valores. Estos se conservan al cambiar el tipo de conexión, así puedes comparar distintas configuraciones con los mismos componentes.

Los resultados indican la resistencia equivalente vista desde la fuente, la corriente total y la potencia total disipada por los resistores. La tabla muestra la caída de tensión, la corriente y la potencia de cada resistor. El circuito usa una fuente ideal de tensión continua y resistores de valor fijo.

## Prueba un circuito mixto

El ejemplo inicial conecta `R1 = 100 Ω` en serie con el par en paralelo formado por `R2 = 200 Ω` y `R3 = 300 Ω`. El par tiene una resistencia equivalente de `120 Ω`, lo que da un total de `220 Ω`. Con una fuente de `9 V`, la corriente total es de aproximadamente `40.91 mA`. La caída de tensión en `R1` es de unos `4.09 V`, y quedan `4.91 V` en cada rama en paralelo. Cambia a **En serie** con los mismos componentes para ver cómo la resistencia total sube a `600 Ω` y la corriente baja a `15 mA`.

## ¿Cómo influye el tipo de conexión en los resultados?

- **En serie**, las resistencias se suman y por cada resistor circula la misma corriente. Cuanto mayor es la resistencia, mayor es la caída de tensión.
- **En paralelo**, todos los resistores tienen la misma tensión. Las corrientes de las ramas se suman para dar la corriente total. La resistencia equivalente es la inversa de la suma de las inversas de las resistencias.
- Para una conexión **mixta**, calcula primero la resistencia equivalente del par en paralelo y después suma la resistencia conectada en serie.

Usa la ley de Ohm, `V = I × R`, para comprobar la tensión y la corriente en cada componente. La potencia se calcula mediante `P = V × I`. Una tensión de fuente negativa invierte los signos de la corriente y de la caída de tensión con respecto a las indicaciones del esquema. Los resistores siguen disipando una potencia positiva.
