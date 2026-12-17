## Encuentra la frecuencia de una nota

Introduce el nombre de una nota, una frecuencia en hercios o un número de nota MIDI. Los otros dos campos se actualizan al escribir. Usa las letras de A a G seguidas del número de octava. Para una tecla negra del piano puedes usar un sostenido o un bemol. Por ejemplo, `F#4` y `Gb4` tienen la misma altura en temperamento igual.

En la notación anglosajona, `C`, `D`, `E`, `F`, `G`, `A` y `B` corresponden a do, re, mi, fa, sol, la y si.

Con A4 ajustado a 440 Hz, el do central es `C4`, nota MIDI 60, a unos 261,626 Hz. Algunos programas musicales llaman C3 o C5 al do central. Usa el número MIDI 60 para comparar la misma tecla entre programas.

## ¿Qué significa la diferencia en cents?

Introduce 445 Hz con A4 en 440 Hz. La nota más cercana es A4 y la frecuencia introducida es unos 19,56 cents más alta. Un valor negativo indica que está por debajo de la nota. Un semitono equivale a 100 cents.

Ajusta la referencia de A4 entre 400 y 480 Hz para adaptarla a tu instrumento o sesión. El último valor editado permanece fijo mientras los demás se ajustan. Para medir un sonido con el micrófono, usa el [afinador cromático](/es/tools/chromatic-tuner/).

## Cómo se convierten los números MIDI a hercios

En el temperamento igual de doce notas, subir 12 semitonos duplica la frecuencia. Para el número MIDI n, la frecuencia en hercios es `A4 × 2^((n − 69) / 12)`, donde A4 es la frecuencia de referencia. MIDI 69 es A4 y MIDI 81 es A5.

Para una frecuencia f, el cálculo inverso es `69 + 12 × log₂(f / A4)`. El entero más cercano da la nota. La fracción restante de semitono multiplicada por 100 da la diferencia con signo en cents. Esta calculadora acepta alturas cuya nota MIDI más cercana esté entre 0 y 127, de C−1 a G9.
