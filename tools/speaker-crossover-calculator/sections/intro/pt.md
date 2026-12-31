## Como calcular um crossover passivo de duas vias

Informe a frequência de cruzamento em hertz e a impedância de cada alto-falante em ohms. Se tiver as curvas de impedância, use como aproximação o módulo da impedância próximo à frequência de cruzamento. A impedância nominal serve como referência inicial. A resistência em corrente contínua medida com um multímetro pode ser bem diferente.

As duas vias se conectam à mesma saída do amplificador. Os dois círculos à esquerda de cada esquema são os terminais de entrada. O retângulo à direita representa o alto-falante como uma resistência. Um indutor (L) em série com o woofer atenua as altas frequências. Um capacitor (C) em série com o tweeter atenua as baixas frequências. Os filtros de segunda ordem acrescentam um componente em paralelo com cada alto-falante.

## Qual filtro escolher?

O filtro de primeira ordem tem inclinação de 6 dB por oitava. Os dois filtros de segunda ordem têm inclinação de 12 dB por oitava. Essas inclinações ocorrem na faixa de rejeição, longe da frequência de cruzamento. No cruzamento, a atenuação por via é de cerca de 3 dB no filtro de primeira ordem e no Butterworth de segunda ordem. No Linkwitz–Riley de segunda ordem, é de cerca de 6 dB por via.

Por exemplo, a 2.500 Hz, com um woofer de 8 Ω e um tweeter de 6 Ω, o filtro Butterworth de segunda ordem usa **0,7203 mH em série e 5,627 µF em paralelo** no woofer. No tweeter, usa **7,503 µF em série e 0,5402 mH em paralelo**.

## Fórmulas e limites práticos

Com frequência angular `ω = 2πf` e resistência `R` de cada via, o filtro de primeira ordem usa `L = R/ω` para o woofer e `C = 1/(ωR)` para o tweeter. Na segunda ordem, use `L = R/(ωQ)` e `C = Q/(ωR)` em cada via. Adote `Q = 1/√2` para Butterworth e `Q = 0.5` para Linkwitz–Riley. As fórmulas fornecem os valores em henrys e farads.

Na frequência de cruzamento, a defasagem entre as duas saídas ideais de segunda ordem é de 180°. Com um Linkwitz–Riley de segunda ordem e alto-falantes alinhados, é comum inverter a polaridade de um deles. A polaridade adequada depende da resposta e da posição dos alto-falantes. Confira a frequência mínima de cruzamento e a inclinação recomendadas para o tweeter, os valores nominais dos componentes e a carga do amplificador. Meça a resposta da caixa acústica pronta, pois a impedância, a sensibilidade e a resistência da bobina afetam o resultado.

Use a [calculadora de reatância](../reactance-calculator/) para verificar um componente em determinada frequência e a [calculadora SPL para alto-falantes](../speaker-spl-calculator/) para estimar o nível sonoro no ponto de escuta.
