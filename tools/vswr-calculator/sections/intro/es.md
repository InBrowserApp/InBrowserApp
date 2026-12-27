## ¿Cuánta potencia refleja una ROE de 2:1?

Selecciona ROE e introduce 2. Se refleja aproximadamente el 11,11 % de la potencia incidente. De 100 W que llegan al puerto de la antena, unos 11,11 W regresan y 88,89 W se aceptan. La pérdida por desadaptación es de unos 0,512 dB. Parte de la potencia aceptada puede convertirse en calor, por lo que esta lectura no indica por sí sola la potencia radiada.

## La pérdida de retorno y S11 tienen signos opuestos

Un analizador de redes que muestra S11 en magnitud logarítmica indica −20 dB donde una ficha técnica puede especificar 20 dB de pérdida de retorno. Elige la lectura disponible y conserva su signo. Ambas dan un módulo del coeficiente de reflexión de 0,1, una ROE de unos 1,22:1 y solo un 1 % de potencia reflejada. Una pérdida de retorno mayor significa menos reflexión.

## Conversión entre mediciones de RF

Para un puerto pasivo con impedancia de referencia real, sea `r = |Γ|` la amplitud de tensión reflejada dividida entre la incidente. La fracción de potencia reflejada es `r²`. La relación de onda estacionaria de tensión es `(1 + r) / (1 − r)`. La pérdida de retorno es `−20 log₁₀(r)` dB y la pérdida por desadaptación es `−10 log₁₀(1 − r²)` dB.

Una adaptación perfecta da ROE 1:1 y pérdida de retorno infinita. Con reflexión total la ROE es infinita y la pérdida de retorno cero. Usa 0 % o 100 % de potencia reflejada para comprobar estos límites. Compara mediciones a la misma frecuencia y plano de referencia. Una línea con pérdidas puede ocultar una mala adaptación de antena. Al [ajustar un dipolo](/es/tools/dipole-antenna-length-calculator/), una ROE baja no demuestra por sí sola resonancia ni revela el signo de la [reactancia](/es/tools/reactance-calculator/).
