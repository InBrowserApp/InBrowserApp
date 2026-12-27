## Cómo calcular una puntuación DOTS

DOTS significa Dynamic Objective Team Scoring y ajusta el total de powerlifting según el peso corporal. Ayuda a comparar actuaciones entre categorías. Elige la fórmula masculina o femenina e introduce tu peso real del pesaje, aunque esté por debajo del límite de tu categoría.

Usa un total registrado o los mejores intentos válidos de sentadilla, press de banca y peso muerto de la misma competición. Si introduces libras, la calculadora convierte peso corporal y total a kilogramos usando 1 lb = 0,45359237 kg.

## Ejemplo para un levantador de 83 kg

Una sentadilla de 210 kg, un press de banca de 140 kg y un peso muerto de 250 kg suman **600 kg**. Con 83 kg, el coeficiente masculino es aproximadamente 0,675087. Multiplicar 600 por el coeficiente completo da **405,05 puntos DOTS**.

Para calcular a la inversa, elige **Puntuación DOTS objetivo** y divide la meta entre el coeficiente. Para 400 puntos con el mismo peso corporal, el total necesario se redondea hacia arriba a 592,52 kg. Si la competición permite incrementos de 2,5 kg, el siguiente total alcanzable es 595 kg. Usa la [calculadora de discos](/es/tools/barbell-plate-calculator/) para planificar la carga.

## Cómo afecta el peso corporal al coeficiente

El coeficiente es 500 dividido entre un polinomio de cuarto grado del peso corporal. Según [OpenPowerlifting](https://gitlab.com/openpowerlifting/opl-data/-/blob/main/crates/coefficients/src/dots.rs), la fórmula masculina usa de 40 a 210 kg y la femenina de 40 a 150 kg. Fuera de esos intervalos, el extremo más cercano determina el coeficiente. El total levantado no cambia.

DOTS, Wilks e IPF GL usan fórmulas distintas. Compara puntuaciones del mismo sistema y con reglas de equipamiento similares. Para estimar desde una serie de entrenamiento usa la [calculadora de una repetición máxima](/es/tools/one-rep-max-calculator/).
