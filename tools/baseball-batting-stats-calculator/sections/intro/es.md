## Cómo calcular el promedio de bateo

Divide los hits entre los turnos oficiales. 30 hits en 100 turnos dan **.300**. Usa la columna AB del box score. Las apariciones al plato incluyen también bases por bolas, pelotazos y sacrificios, que no cuentan como turnos oficiales.

Incluye **todos los hits** en H. Un jonrón suma uno en H y uno en HR. Al restar dobles, triples y jonrones de los hits quedan los sencillos. Si solo conoces AB y H, consulta el promedio. Los demás cálculos toman los campos vacíos como cero.

## Cómo leer la línea de bateo

El orden es promedio, porcentaje de embasado y slugging. En el ejemplo la línea es `.300/.372/.490` y el OPS es **.862**.

- **AVG** = `H / AB`. Cada hit vale lo mismo.
- **OBP** = `(H + BB + HBP) / (AB + BB + HBP + SF)`. Con 10 bases por bolas, 2 pelotazos y 1 elevado de sacrificio, el bateador se embasó 42 veces en 113 oportunidades válidas. Incluye las bases intencionales en BB. Los toques de sacrificio quedan fuera.
- **SLG** = `TB / AB`. Con 19 sencillos, 6 dobles, 2 triples y 3 jonrones, las bases totales son `19 + 2 × 6 + 3 × 2 + 4 × 3 = 49`. Las bases por bolas y los robos no suman bases totales.
- **OPS** = `OBP + SLG`. Primero se suman las tasas sin redondear y luego se redondea a tres decimales. SLG y OPS pueden superar 1.000.

## Cómo combinar partidos

Suma los recuentos antes de calcular. Batear de 2-1 y luego de 4-1 da 2 hits en 6 turnos, o **.333**. Promediar los dos promedios daría por error .375.

Con una sola base por bolas, el OBP es 1.000 pero no hay turnos oficiales. AVG, SLG y OPS quedan sin definir. Usa el [contador](../tally-counter/) para registrar eventos o el [marcador en línea](../online-scoreboard/) para las carreras.
