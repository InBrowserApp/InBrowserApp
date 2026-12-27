## ¿Cuántos milisegundos dura una muestra de audio?

A 48 kHz, una muestra dura unos 0,020833 ms. A 44,1 kHz dura unos 0,022676 ms. Usa la frecuencia de muestreo del proyecto en hercios, por ejemplo `48000`. En estéreo cuenta fotogramas de muestra. Las muestras izquierda y derecha del mismo instante cuentan como un fotograma.

Para convertir muestras a milisegundos, multiplica el número por 1.000 y divide entre la frecuencia. Si un complemento indica 480 muestras de retraso a 48 kHz, el retraso es `480 × 1000 / 48000 = 10 ms`. Comprueba si el programa ya lo compensa antes de mover un clip.

## Convertir milisegundos a muestras

Multiplica el tiempo en milisegundos por la frecuencia y divide entre 1.000. Para una edición de 5 ms a 44,1 kHz, el resultado es `5 × 44100 / 1000 = 220.5` muestras. Un editor que mueve clips en muestras enteras necesita redondear. El conversor redondea el punto medio hacia arriba a 221 muestras, unos 5,011338 ms.

Para un retardo basado en tempo usa primero la [calculadora de BPM a milisegundos](/es/tools/bpm-to-ms-calculator/) e introduce aquí esa duración.

## ¿Cuánta latencia añade un búfer de audio?

Un búfer de 256 muestras a 48 kHz contiene unos 5,333 ms de audio. Reducir su tamaño a la mitad reduce ese tiempo a la mitad y deja menos tiempo al ordenador para procesar cada bloque. Si oyes clics o interrupciones, prueba un búfer mayor.

La tabla muestra un búfer. La grabación y monitorización pueden implicar búferes de entrada y salida, convertidores, controladores y complementos. Para conocer la latencia real de ida y vuelta, mide una grabación de bucle. Para el espacio de grabación usa la [calculadora de tamaño de audio](/es/tools/audio-file-size-calculator/).
