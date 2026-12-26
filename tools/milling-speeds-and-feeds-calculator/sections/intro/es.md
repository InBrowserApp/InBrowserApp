## Cómo calcular las velocidades y avances de fresado

Parte de la velocidad de corte y el avance por diente indicados por el fabricante para el material y la operación. Introduce el diámetro de corte efectivo y el número de dientes que cortan en cada revolución. Para una fresa de extremo estándar de cuatro dientes, introduce 4. Al cambiar de unidades se convierten los datos, por lo que puedes usar una tabla en pulgadas en una fresadora CNC métrica.

### De la velocidad de corte a las RPM del husillo

En una revolución, el filo recorre una distancia de `π × diámetro`. Para un diámetro en milímetros y una velocidad de corte en m/min, usa `RPM = 1000 × velocidad de corte / (π × diámetro)`. Para pulgadas y pies por minuto (SFM), sustituye 1000 por 12.

El avance por diente, llamado a menudo «chip load» en las tablas de herramientas, es la distancia que avanza la fresa entre dientes sucesivos. Multiplícalo por el número de dientes efectivos para obtener el avance por revolución y después por las RPM del husillo para obtener el avance de mesa en mm/min o pulgadas por minuto (IPM).

### ¿Qué ocurre si la máquina no alcanza el objetivo?

Una fresa de 10 mm a 120 m/min da unas 3819,72 RPM. Al redondear hacia abajo a 3819 RPM, con cuatro dientes y 0,05 mm por diente se obtiene `3819 × 4 × 0,05 = 763,8 mm/min`.

Si el avance está limitado a 600 mm/min, el husillo debe reducirse a `600 / (4 × 0,05) = 3000 RPM` para mantener el mismo avance por diente. La velocidad de corte real baja a unos 94,25 m/min. Si el máximo del husillo es aún menor, prevalece ese límite.

Comprueba que las RPM resultantes superan el mínimo del husillo y que la menor velocidad de corte es adecuada para la herramienta y la pieza. El compromiso radial, el adelgazamiento de viruta, el voladizo de la herramienta y la rigidez de la máquina afectan al avance por diente adecuado. La calculadora no compensa estos factores.

Para patrones circulares de agujeros, usa la [calculadora de círculo de pernos](/es/tools/bolt-circle-calculator/) para obtener las coordenadas de los centros. También puedes [medir un dibujo CAD](/es/tools/cad-measurement/) antes de preparar el trabajo.
