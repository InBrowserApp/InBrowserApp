## Quanto a evaporação pode resfriar o ar?

A temperatura comum do ar é a **temperatura de bulbo seco**. Quando a água evapora no ar não saturado, ela absorve calor. A temperatura termodinâmica de bulbo úmido estima onde esse resfriamento terminaria se o ar atingisse a saturação sem trocar calor com o ambiente.

A **30 °C, 50% de umidade relativa e 1013,25 hPa**, a temperatura de bulbo úmido é de cerca de **22,0 °C (71,6 °F)**. A diferença de 8,0 °C é chamada de depressão de bulbo úmido e indica um limite ideal para o resfriamento evaporativo direto. Aparelhos reais geralmente resfriam menos. A 100% de umidade relativa, as temperaturas coincidem.

## Qual pressão devo inserir?

Use a pressão na estação no local da medição. Muitos aplicativos meteorológicos mostram a pressão corrigida ao nível do mar, que pode ser alta demais em altitude. Um milibar equivale a um hectopascal (hPa). Multiplique quilopascais por 10 para obter hPa. Aos mesmos 30 °C e 50% de umidade, uma pressão de 850 hPa reduz a estimativa para cerca de 21,6 °C.

## Como funciona o cálculo

A calculadora usa equações psicrométricas da ASHRAE. A umidade relativa expressa como fração multiplicada pela pressão de vapor de saturação resulta na pressão de vapor `e`. Com a pressão total `P` na mesma unidade, a razão de umidade é `W = 0.621945 × e / (P − e)` em quilogramas de vapor de água por quilograma de ar seco. O resultado é mostrado em gramas por quilograma.

Para a temperatura `T` em °C, a entalpia do ar úmido é `1.006T + W(2501 + 1.86T)` em kJ por quilograma de ar seco. O cálculo estreita o intervalo de temperatura até que o balanço de energia na saturação corresponda à razão de umidade informada. Abaixo de zero, usa gelo para a superfície úmida. Se tanto o gelo quanto a água fornecerem uma solução perto do congelamento, a calculadora usa o resultado para água líquida. Um pavio líquido pode apresentar outra leitura perto do congelamento.

## Bulbo úmido, ponto de orvalho e estresse térmico

O [ponto de orvalho](/pt/tools/dew-point-calculator/) é a temperatura na qual o ar resfriado sem adição de umidade atinge a saturação. O [índice de calor](/pt/tools/heat-index-calculator/) estima a sensação de calor no ar úmido à sombra. Avaliar o estresse térmico pelo WBGT exige outras medições, incluindo calor radiante. Este cálculo não determina um tempo seguro de exposição.
