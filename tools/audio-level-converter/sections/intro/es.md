## Cómo convertir dBu y dBV a voltios

Compara el nivel de salida de una interfaz de audio con la especificación de entrada de una mesa de mezclas o amplificador. Introduce el nivel en su unidad original. Para calcular desde una lectura del medidor, edita la tensión RMS.

Ambas escalas describen relaciones de tensión. Este conversor usa las referencias redondeadas habituales de **0,775 V RMS para 0 dBu** y **1 V RMS para 0 dBV**. Algunas especificaciones usan la referencia histórica de aproximadamente 0,7746 V para dBu, por lo que las últimas cifras pueden variar.

- Desde dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- Desde dBV: `V RMS = 10^(dBV / 20)`.
- Desde tensión: `nivel = 20 × log₁₀(V RMS / referencia)`. Cero voltios no tiene nivel finito en decibelios.

## ¿Qué diferencia hay entre +4 dBu y −10 dBV?

Un nivel nominal profesional de **+4 dBu** equivale a unos **1,228 V RMS**. Un nivel de consumo habitual de **−10 dBV** equivale a unos **0,316 V RMS**. La diferencia es de unos **11,79 dB** porque las tensiones de referencia son distintas. Comprueba por separado el nivel máximo de entrada para evaluar la saturación.

## Leer una onda senoidal en un osciloscopio

En una onda senoidal centrada en cero, la tensión de pico es la tensión RMS multiplicada por `√2`. La tensión pico a pico es el doble de la de pico. Una onda de **2 Vpp** tiene un pico de **1 V** y unos **0,707 V RMS**. La música y otras ondas pueden tener relaciones distintas.

Las lecturas digitales dBFS necesitan un valor de calibración de la interfaz para obtener una tensión analógica. La presión sonora en dB SPL también depende del transductor. Para estimar potencia en una carga resistiva, usa la [calculadora de la ley de Ohm](/es/tools/ohms-law-calculator/) con tensión RMS y resistencia. Para sensibilidad de auriculares y niveles de escucha, usa la [calculadora de potencia para auriculares](/es/tools/headphone-power-calculator/).
