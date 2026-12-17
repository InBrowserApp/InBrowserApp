## Encontre a frequência de uma nota

Insira o nome de uma nota, uma frequência em hertz ou um número de nota MIDI. Os outros dois campos são atualizados enquanto você digita. Use as letras de A a G seguidas do número da oitava. Para uma tecla preta do piano, você pode inserir um sustenido ou um bemol. Por exemplo, `F#4` e `Gb4` têm a mesma altura no temperamento igual.

As letras `C`, `D`, `E`, `F`, `G`, `A` e `B` correspondem a dó, ré, mi, fá, sol, lá e si.

Com A4 ajustado para 440 Hz, o dó central é `C4`, nota MIDI 60, a cerca de 261.626 Hz. Alguns programas musicais chamam o dó central de C3 ou C5. Use o número MIDI 60 para comparar a mesma tecla entre programas.

## O que significa a diferença em cents?

Insira 445 Hz com A4 em 440 Hz. A nota mais próxima é A4 e a frequência inserida é cerca de 19.56 cents mais alta. Um valor negativo indica que ela está abaixo da nota. Um semitom contém 100 cents.

Ajuste a referência A4 entre 400 e 480 Hz para corresponder ao seu instrumento ou sessão. O último valor editado permanece fixo enquanto os outros são ajustados. Para medir um som com um microfone, use o [afinador cromático](/pt/tools/chromatic-tuner/).

## Como converter números MIDI em hertz

No temperamento igual de doze notas, subir 12 semitons dobra a frequência. Para o número MIDI n, a frequência em hertz é `A4 × 2^((n − 69) / 12)`, em que A4 é a frequência de referência. MIDI 69 é A4 e MIDI 81 é A5.

Para uma frequência f, o cálculo inverso é `69 + 12 × log₂(f / A4)`. O número inteiro mais próximo indica a nota. A fração restante de semitom multiplicada por 100 fornece a diferença com sinal em cents. Esta calculadora aceita alturas cujo número MIDI mais próximo esteja entre 0 e 127, de C−1 a G9.
