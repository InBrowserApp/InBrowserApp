## Cómo convertir un audio en una imagen de su forma de onda

Elige una grabación o prueba el sonido de ejemplo. El estilo **Continuo** muestra un contorno detallado y **Barras** simplifica la imagen para tamaños pequeños. Ajusta las dimensiones y el color de la onda. Deja el fondo transparente para superponerla a una foto o desactiva la transparencia y elige un color de fondo.

Por ejemplo, graba un saludo breve con la [grabadora de audio](/tools/audio-recorder/). Usa el [recortador de audio](/tools/audio-trimmer-merger/) para quitar las pausas largas del principio y del final y aprovechar todo el ancho de la imagen. Exporta un PNG panorámico para una diapositiva o un SVG escalable para imprimir una tarjeta.

## ¿Qué muestra la forma de onda?

El tiempo avanza de izquierda a derecha. En cada intervalo se toma el mayor valor absoluto de las muestras de todos los canales disponibles. El pico más alto determina la escala de toda la imagen. La onda se refleja respecto al eje central, por lo que ambas mitades muestran los mismos picos. Una grabación de volumen bajo puede alcanzar la misma altura que una de volumen alto.

Las tres notas del ejemplo producen tres grupos de picos que van disminuyendo. Un clic breve también puede generar un pico alto. Para identificar las frecuencias presentes, usa el [espectrograma de audio](/tools/audio-spectrogram/).

## ¿PNG o SVG?

El PNG tiene dimensiones fijas en píxeles y funciona en la mayoría de los editores. El SVG conserva la nitidez al ampliarlo. El fondo a cuadros solo indica transparencia en la vista previa. Ninguno de los archivos contiene audio reproducible.

Todo se procesa en tu navegador. Elige un archivo mono o estéreo de hasta 5 minutos y 64 MiB. Los formatos compatibles dependen del navegador. Si no puedes abrir la grabación, prueba a pasarla a WAV con el [conversor de audio](/tools/audio-converter/).
