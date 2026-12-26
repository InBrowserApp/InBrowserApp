## Cómo leer un código de condensador de tres cifras

En muchos condensadores cerámicos y de película, las dos primeras cifras son significativas. La tercera indica un multiplicador en picofaradios (pF). Si la última cifra va de 0 a 7, multiplica por diez elevado a esa cifra. Por ejemplo, **104** significa 10 × 10⁴ pF = 100.000 pF = **100 nF** = 0,1 µF. Un cero final indica multiplicar por uno, así que **100** equivale a 10 pF.

En esta convención hay dos cifras multiplicadoras que representan fracciones. **8** significa × 0,01 y **9** significa × 0,1. Por tanto, **478** equivale a 0,47 pF y **479** a 4,7 pF. Consulta la hoja de datos del fabricante para otros sistemas de marcado.

## ¿Qué significa la letra de 473J?

Las tres cifras dan 47 × 1.000 pF, o **47 nF**. La letra J indica una tolerancia de ±5 %. El cinco por ciento de 47 nF es 2,35 nF, por lo que el intervalo especificado es de **44,65 a 49,35 nF**. K significa ±10 %, M ±20 % y Z de −20 % a +80 %.

Un código sin letra solo indica el valor nominal. El código no establece la tensión nominal, la polaridad ni el dieléctrico. Compruébalos por separado antes de elegir un reemplazo.

## Encontrar un código a partir de una capacidad

Incluye la unidad con el número. Introduce **0,1 µF** o **100 nF** para obtener **104**. Puedes escribir uF para µF. Un microfaradio equivale a 1.000 nF o 1.000.000 pF. Un valor como 123 nF no tiene un código exacto en este formato de dos cifras significativas. La calculadora no lo redondea a otro componente.

Usa la [calculadora de constante de tiempo RC](../rc-time-constant-calculator/) para explorar cómo afecta la capacidad al tiempo de carga. Para una resistencia de chip, usa la [calculadora de códigos de resistencias SMD](../smd-resistor-code-calculator/), que lee marcas en ohmios.
