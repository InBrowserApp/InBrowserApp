## ¿Cuándo importa el orden?

Introduce el número de elementos distintos **n** y cuántos quieres seleccionar **r**. Ambos resultados se actualizan mientras escribes. Para decidir cuál usar, pregunta si intercambiar dos elementos elegidos cambia el resultado.

- **Combinaciones (nCr).** Elige 3 personas de 10 para un equipo. Las mismas tres personas forman un equipo en cualquier orden. Hay **120** equipos posibles.
- **Variaciones (nPr).** Otorga oro, plata y bronce a 3 de las mismas 10 personas. Intercambiar oro y plata cambia el resultado. Hay **720** podios posibles.

Sin repetición, hay 10 opciones para el primer puesto, 9 para el segundo y 8 para el tercero. Esto da `10 × 9 × 8 = 720`. Cada equipo aparece en `3! = 6` órdenes, por lo que dividir entre 6 da 120. En general, `nPr = n! / (n − r)!` y `nCr = nPr / r!`. El signo de exclamación indica un factorial, con `0! = 1`.

## ¿Qué ocurre si un elemento puede elegirse más de una vez?

Activa **Permitir repetición** para reutilizar elementos. Un código de tres dígitos con cifras del 0 al 9 tiene `10³ = 1000` posibilidades, incluido 000. Para elecciones ordenadas la fórmula es `n^r`. Para elecciones no ordenadas, como tres bolas de entre diez sabores de helado, usa `C(n + r − 1, r)`. Esto da `C(12, 3) = 220` combinaciones de sabores.

Seleccionar cero elementos da una posibilidad: la selección vacía. Todos los resultados son enteros exactos. Copia cualquiera de los resultados para conservar todas sus cifras. Para calcular la probabilidad de un número concreto de éxitos en ensayos independientes, usa la opción binomial de la [calculadora de distribuciones de probabilidad](/es/tools/probability-distribution-calculator/).
