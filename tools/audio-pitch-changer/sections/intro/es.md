## Cómo cambiar la tonalidad de una canción

Elige una pista de acompañamiento o prueba el sonido de tres notas. Ajusta **Cambio de tono (semitonos)** y selecciona **Cambiar tono**. Usa los dos reproductores para comparar las grabaciones original y modificada. Si las notas más agudas son difíciles de cantar, empieza con −2 para bajar la canción un tono entero.

Cada paso es un semitono. De do a re se necesitan +2, y de do a si hacia abajo, −1. Un cambio de +12 sube cada nota una octava. El tono de referencia muestra cómo cambiaría una nota de 440 Hz con el ajuste elegido. No mide la tonalidad de tu archivo.

## ¿Se mantiene el mismo tempo?

La herramienta multiplica las frecuencias por `2^(n/12)`, donde `n` es el cambio en semitonos. Con −12, un tono de 440 Hz pasa a 220 Hz. La herramienta compensa el cambio de velocidad estirando o comprimiendo el audio en el tiempo. El pulso mantiene aproximadamente el tempo original y la duración puede variar ligeramente.

El efecto se aplica a toda la mezcla, incluidas voces y batería. Los cambios grandes pueden alterar el carácter de una voz o difuminar ataques bruscos. Para practicar más despacio con el tono original, usa el [cambiador de velocidad de audio](/es/tools/audio-speed-changer/).

## ¿Qué puedo descargar?

El navegador procesa localmente la primera pista de audio y exporta un WAV PCM de 48 kHz y 16 bits con hasta dos canales. La salida está limitada a 10 minutos. Para una canción más larga, [recorta primero la sección que necesitas](/es/tools/audio-trimmer-merger/). Si tienes un archivo MIDI, usa el [transpositor MIDI](/es/tools/midi-transposer/) para cambiar las notas directamente.
