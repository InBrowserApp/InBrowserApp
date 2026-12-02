## Traza la respuesta en frecuencia de un filtro RC o RLC

Elige un filtro paso bajo, paso alto o paso banda e introduce los valores de sus componentes en unidades como kΩ, nF o mH. Los dos diagramas de Bode comparten un eje logarítmico de frecuencia. La ganancia en decibelios indica cómo cambia la amplitud de una entrada sinusoidal. La fase en grados indica cuánto se desplaza la salida respecto a la entrada. Mueve el marcador de frecuencia o escribe una frecuencia para consultar sus valores exactos. Los diagramas se centran en la zona de corte o de resonancia.

El esquema indica entre qué bornes se toma la tensión de salida. En un circuito RC, la salida se toma en el condensador para el filtro paso bajo y en la resistencia para el filtro paso alto. En un circuito RLC en serie, se toma en el condensador para el filtro paso bajo, en la resistencia para el filtro paso banda o en el inductor para el filtro paso alto.

## Frecuencia de corte, resonancia y ancho de banda

La frecuencia de corte de un filtro RC es 1/(2πRC). En ese punto, la magnitud es 1/√2 de la tensión en la banda de paso, aproximadamente −3,01 dB. Por ejemplo, una resistencia de 1 kΩ y un condensador de 100 nF dan una frecuencia de corte cercana a 1,59 kHz. En el corte, la fase es de −45° para el filtro paso bajo y de +45° para el filtro paso alto.

En un circuito RLC en serie, las reactancias inductiva y capacitiva se anulan a una frecuencia de 1/(2π√(LC)). El factor de calidad Q es √(L/C)/R. Cuanto mayor es Q, más estrecha es la banda de paso del filtro paso banda. Su ancho de banda a −3 dB es R/(2πL). En los filtros RLC paso bajo y paso alto, la frecuencia que se muestra es la de resonancia en serie. La ganancia a esa frecuencia depende de Q. El máximo de magnitud y el corte pueden aparecer a otra frecuencia.

## Qué modelo usan los diagramas

El cálculo usa componentes ideales, una fuente de impedancia nula y una salida sin carga. La resistencia de la fuente, una carga conectada y las pérdidas de los componentes reales pueden modificar la respuesta, sobre todo cerca de la resonancia. Usa las curvas para comparar valores y anticipar tendencias antes de incluir esos detalles en el modelo o medir un prototipo.
