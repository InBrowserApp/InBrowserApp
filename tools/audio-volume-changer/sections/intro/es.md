## Cómo subir o bajar el volumen de un archivo de audio

Elige una grabación o prueba el ejemplo. Mueve el control o elige una ganancia en decibelios y aplica el cambio. Compara ambas versiones al mismo volumen de reproducción antes de descargar. Empieza con los altavoces o auriculares a bajo volumen.

Para una nota de voz baja, prueba **+6 dB**. Para bajar la música de fondo bajo la voz, prueba **−6 dB**. Estos cambios aproximadamente duplican o reducen a la mitad la amplitud de la señal, no la sonoridad percibida. La misma ganancia se aplica a ambos canales estéreo y a cualquier ruido de fondo.

## ¿Por qué se limitó el aumento?

La herramienta comprueba la muestra de mayor valor absoluto en ambos canales. Si el pico está en −3 dBFS y solicitas +6 dB, solo se pueden aplicar **+3 dB** antes de alcanzar el máximo digital. Esto evita la saturación de muestras. No repara distorsión existente ni mide picos entre muestras.

Para una sonoridad percibida uniforme entre grabaciones, usa el [normalizador de sonoridad](/es/tools/audio-loudness-normalizer/). Para ajustar graves o agudos por separado, usa el [ecualizador de audio](/es/tools/audio-equalizer/).

## ¿Qué formatos puedo usar?

Las entradas habituales incluyen MP3, WAV, FLAC, M4A y OGG, según el navegador. El procesamiento permanece en tu dispositivo. La descarga es un WAV de 16 bits a 48 kHz con la disposición mono o estéreo original. Puede ser mayor que una fuente comprimida. Para grabaciones más largas, [recorta el audio](/es/tools/audio-trimmer-merger/) a cinco minutos o menos primero.
