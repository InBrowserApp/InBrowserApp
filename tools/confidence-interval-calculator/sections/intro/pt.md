## Como calcular um intervalo de confiança para uma média

Para medições independentes com desvio padrão populacional desconhecido, insira tamanho da amostra, média e desvio padrão **amostral** (calculado com `n − 1`). Se tiver os valores individuais, use primeiro a [calculadora de desvio padrão](../standard-deviation-percentile-calculator/).

Suponha que 25 entregas tenham levado em média 40 minutos com desvio padrão amostral de 5 minutos. O erro padrão é `5 / √25 = 1` minuto. Com 95% de confiança e 24 graus de liberdade, o valor crítico t é cerca de 2,064. Somando e subtraindo a margem de erro, obtemos **37,94 a 42,06 minutos** para a média populacional. Entregas individuais podem demorar muito mais. Para amostras pequenas, o método t supõe uma população aproximadamente normal. Forte assimetria ou valores atípicos podem distorcer o resultado.

## Estimar uma proporção por contagens

Se 60 de 100 entrevistados responderam sim, insira 100 e 60. A proporção observada é 60% e o intervalo de escore de Wilson de 95% é aproximadamente **50,20% a 69,06%**. Use observações independentes com dois resultados possíveis e uma probabilidade comum de sucesso.

Os limites de Wilson permanecem entre 0% e 100% mesmo com contagens pequenas. Com zero sucessos em 10 ensaios, o limite superior de 95% ainda é cerca de 27,75%. Um intervalo simétrico simples baseado na proporção observada teria largura zero aqui.

## O que significa 95% de confiança?

Em muitas amostras aleatórias comparáveis, cerca de 95% dos intervalos calculados assim conteriam o valor populacional verdadeiro sob as hipóteses do modelo. A cobertura real pode variar, especialmente para contagens discretas. A porcentagem descreve o procedimento. Ela não informa qual fração das observações está no intervalo.

Aumentar a confiança amplia o intervalo para os mesmos dados. Amostras maiores geralmente o estreitam, mas não corrigem viés de seleção. Para planejar uma pesquisa com margem de erro desejada, use a [calculadora de tamanho de amostra](../survey-sample-size-calculator/).
