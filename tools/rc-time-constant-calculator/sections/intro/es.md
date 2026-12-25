## ¿Cuánto tarda en cargarse un condensador?

Introduce la resistencia y la capacitancia y selecciona carga o descarga. Ajusta el tiempo transcurrido para comprobar el voltaje del condensador en ese instante. Introduce un voltaje objetivo para hallar el tiempo hasta cruzar ese umbral. Estas dos lecturas son independientes.

La constante de tiempo RC es `τ = R × C`. Usa ohmios y faradios para obtener segundos. Con **10 kΩ y 100 µF**, la constante es **1 s**. Duplicar cualquiera de los componentes duplica el tiempo para alcanzar la misma fracción del cambio de voltaje.

- **Carga** desde cero hacia una alimentación constante: `V(t) = Vs × (1 − exp(−t/τ))`. Con 5 V, el condensador alcanza unos 3,161 V tras 1 s y cruza 3,3 V después de unos 1,079 s.
- **Descarga** a través de la resistencia: `V(t) = V₀ × exp(−t/τ)`. Desde 5 V quedan unos 1,839 V tras 1 s. En ambos sentidos, llegar a la mitad tarda unos 0,693 s en este ejemplo.

## ¿Por qué usar cinco constantes de tiempo?

Tras una constante se completa aproximadamente el 63,2% del cambio de voltaje. Tras cinco, aproximadamente el 99,33%. La curva ideal se aproxima asintóticamente al voltaje final, así que elige un objetivo estrictamente entre cero y el voltaje completo.

Para un retardo RC, usa el umbral de conmutación de entrada de la ficha técnica. El modelo supone resistencia y capacitancia constantes sin fugas ni carga adicional. Las tolerancias y la carga pueden cambiar el retardo. Para corte y fase de filtros, consulta el [diagrama de Bode RC y RLC](../rc-rlc-bode-plot/).
