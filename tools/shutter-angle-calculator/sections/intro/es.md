## Convertir entre ángulo y velocidad de obturación

Elige la frecuencia de grabación de la cámara. Introduce el ángulo de obturación para calcular el tiempo de exposición, o selecciona la velocidad de obturación e introduce una fracción como `1/50` para calcular el ángulo. La comparación muestra cómo mantener el mismo ángulo al cambiar la frecuencia. Usa el ajuste disponible más cercano y comprueba el ángulo real si la velocidad exacta no está disponible.

Un obturador rotativo de cine expone cada fotograma a través de una abertura medida en grados. Las cámaras digitales usan la misma convención para describir qué parte del intervalo de cada fotograma recibe luz.

- Tiempo de exposición en segundos = ángulo de obturación ÷ (360 × fotogramas por segundo).
- Ángulo de obturación = tiempo de exposición en segundos × fotogramas por segundo × 360.

A 24 fps, `1/50` s da 172,8°. A 25 fps, la misma velocidad da 180°. Un ángulo de 360° abarca un intervalo completo y es el límite superior de este cálculo. La lectura de la cámara puede limitar la exposición más larga disponible.

## ¿Qué significa la regla de obturación de 180°?

A 180°, el obturador está abierto durante la mitad de cada intervalo de fotograma. A 24 fps son `1/48` s, unos 20,83 ms; a 60 fps son `1/120` s. Si grabas a 120 fps y reproduces a 24 fps para obtener cámara lenta, usa **120 fps** en la calculadora. Con 180° necesitas entonces `1/240` s.

Un ángulo menor reduce el desenfoque de movimiento y deja entrar menos luz. Uno mayor produce más desenfoque a la misma frecuencia. La regla de 180° es un punto de partida. Haz pruebas con la iluminación real: la atenuación de LED y las luces conectadas a la red pueden causar parpadeo incluso a 180°.

## Frecuencias de fotogramas fraccionarias

Los ajustes de 23,976, 29,97 y 59,94 fps usan `24000/1001`, `30000/1001` y `60000/1001` fps. Una frecuencia personalizada usa el valor introducido. Por ejemplo, 180° con el ajuste de 23,976 da aproximadamente `1/47,952` s.

Usa la [calculadora de código de tiempo SMPTE](/es/tools/timecode-calculator/) para convertir números de fotograma en posiciones de la línea de tiempo. Si la imagen es demasiado luminosa con la velocidad elegida, la [calculadora de filtros ND](/es/tools/nd-filter-calculator/) muestra cuánta luz transmite un filtro.
