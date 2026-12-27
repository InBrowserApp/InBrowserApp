## Quanta potência uma ROE de 2:1 reflete?

Selecione ROE e informe 2. Cerca de 11,11% da potência incidente é refletida. Para 100 W chegando à porta da antena, cerca de 11,11 W retornam e 88,89 W são aceitos. A perda por descasamento é cerca de 0,512 dB. Parte da potência aceita pode virar calor, então essa leitura sozinha não determina a potência irradiada.

## Perda de retorno e S11 têm sinais opostos

Um analisador de redes que mostra S11 em magnitude logarítmica exibe −20 dB onde uma ficha técnica pode indicar 20 dB de perda de retorno. Escolha a leitura disponível e mantenha o sinal. Ambas resultam em módulo do coeficiente de reflexão de 0,1, ROE de cerca de 1,22:1 e apenas 1% de potência refletida. Maior perda de retorno significa menor reflexão.

## Convertendo medições de RF

Para uma porta passiva com impedância de referência real, seja `r = |Γ|` a amplitude da tensão refletida dividida pela incidente. A fração de potência refletida é `r²`. A relação de onda estacionária de tensão é `(1 + r) / (1 − r)`. A perda de retorno é `−20 log₁₀(r)` dB e a perda por descasamento é `−10 log₁₀(1 − r²)` dB.

Um casamento perfeito resulta em ROE 1:1 e perda de retorno infinita. Em reflexão total a ROE é infinita e a perda de retorno é zero. Use 0% ou 100% de potência refletida para verificar esses limites. Compare medições na mesma frequência e plano de referência. Uma linha com perdas pode esconder um mau casamento da antena. Ao [ajustar um dipolo](/pt/tools/dipole-antenna-length-calculator/), uma ROE baixa sozinha não comprova ressonância nem revela o sinal da [reatância](/pt/tools/reactance-calculator/).
