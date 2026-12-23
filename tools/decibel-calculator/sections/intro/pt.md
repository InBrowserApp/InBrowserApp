## Como somar decibéis

Dois ventiladores independentes que produzem 60 dB cada na sua mesa resultam juntos em cerca de **63,01 dB**. Dez ventiladores iguais resultam em 70 dB. Os decibéis usam escala logarítmica, então dobrar a energia sonora acrescenta cerca de 3 dB. Isso não significa que o som pareça duas vezes mais alto.

Digite o nível de cada fonte isolada na mesma posição de escuta. Adicione linhas para mais fontes. A calculadora converte cada nível em uma razão linear, soma as razões e converte o resultado de volta para decibéis.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Uma fonte mais silenciosa pode fazer pouca diferença. Combinar 70 dB e 60 dB resulta em cerca de 70,41 dB, apenas 0,41 dB acima da fonte mais intensa.

## Como subtrair o ruído de fundo

Meça o total com o equipamento ligado, depois desligue-o e meça o fundo sem mover o medidor. Para um total de 65 dB e fundo de 60 dB, a diferença é de 5 dB, mas o equipamento sozinho contribui com cerca de **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

O total deve superar o fundo. Uma diferença inferior a 3 dB torna a estimativa sensível a erros de medição. Tente novamente quando a sala estiver mais silenciosa.

## Quais leituras posso combinar?

Use fontes independentes e simultâneas com a mesma referência, ponderação de frequência e tempo de integração. Por exemplo, mantenha todas as leituras em dB(A) e interprete o resultado em dB(A). Evite misturar leituras com ponderações A e C.

Sinais sincronizados em fase podem se reforçar ou cancelar. Medições feitas em períodos sucessivos exigem média temporal para cálculos de exposição. Para medições de salas, consulte a [calculadora de tempo de reverberação](/pt/tools/reverberation-time-calculator/) e a [calculadora de modos da sala](/pt/tools/room-mode-calculator/).
