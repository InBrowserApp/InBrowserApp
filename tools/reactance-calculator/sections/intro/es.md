## Cómo calcular la reactancia capacitiva e inductiva

Elige **Condensador** o **Inductor**, selecciona la magnitud que necesitas e introduce los dos valores conocidos. Para una señal sinusoidal, la reactancia describe cómo un componente se opone a la corriente alterna al almacenar y devolver energía. Su magnitud se mide en ohmios (Ω).

- **Condensador** — `X_C = 1 / (2πfC)`. Un condensador de 100 nF tiene una reactancia de unos 1.591,55 Ω a 1 kHz y de solo 159,15 Ω a 10 kHz. Usa la [calculadora de códigos de condensadores](../capacitor-code-calculator/) para leer una marca como 104.
- **Inductor** — `X_L = 2πfL`. Un inductor de 10 mH tiene unos 62,83 Ω de reactancia a 1 kHz. A 10 kHz aumenta a 628,32 Ω.

Las fórmulas usan la frecuencia `f` en hercios, la capacitancia `C` en faradios y la inductancia `L` en henrios. Comprueba la unidad junto a cada valor. Un microfaradio (µF) equivale a 1.000 nanofaradios (nF).

## Encontrar el valor de un componente o la frecuencia

Por ejemplo, para obtener 100 Ω de reactancia capacitiva a 1 kHz, elige **Capacitancia** e introduce esos dos valores. La capacitancia necesaria es de unos 1,592 µF. Un inductor con la misma magnitud de reactancia a esa frecuencia necesitaría unos 15,92 mH.

Para hallar la frecuencia, usa `f = 1 / (2πCX_C)` para un condensador o `f = X_L / (2πL)` para un inductor.

## ¿Por qué la impedancia de un condensador tiene signo negativo?

La calculadora usa magnitudes positivas. En la convención fasorial habitual, un condensador tiene una impedancia `Z = −jX_C` y un inductor `Z = +jX_L`. La unidad imaginaria `j` describe el desfase de un cuarto de ciclo. En un circuito en serie estas reactancias opuestas pueden cancelarse. Explora la resonancia con la [calculadora de diagramas de Bode RC y RLC](../rc-rlc-bode-plot/).

En régimen permanente de corriente continua, un condensador ideal actúa como un circuito abierto y un inductor ideal como un cortocircuito. Usa aquí una frecuencia positiva. Los componentes reales tienen resistencia y efectos parásitos, especialmente cerca de la autorresonancia. Consulta la curva de impedancia del fabricante al seleccionar un componente físico.
