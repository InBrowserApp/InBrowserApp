## Como interpretar um gráfico de Bland–Altman?

Meça a mesma grandeza com dois métodos e use a mesma unidade. Cole um par por linha, começando pelo valor do método A. Os pares devem ser independentes entre si. O eixo horizontal mostra a média de cada par e o vertical mostra a diferença com sinal. Um valor positivo de `A − B` indica que A fornece a leitura mais alta.

O primeiro par do exemplo contém 21 e 20. O ponto tem média de 20,5 e diferença de 1. Ao mudar para `B − A`, a diferença passa a −1 e a média continua igual. O CSV mantém os números das linhas originais para que você possa localizar as medidas de cada ponto.

## Como calcular os limites de concordância de 95%?

O viés é a média das diferenças. Calcule o desvio padrão amostral (DP) das diferenças usando `n − 1` no denominador da variância. Para obter o limite inferior, subtraia do viés 1,96 vezes o desvio padrão. Para o limite superior, some essa mesma quantidade ao viés.

Nos dez pares do exemplo, o viés é 1 e o desvio padrão é 2. Os limites são −2,92 e 4,92. O último par tem diferença de 6, acima do limite superior. Confira as leituras originais e como foram obtidas antes de decidir se deve excluir um par.

## Os dois métodos podem ser usados de forma intercambiável?

Mesmo com alta correlação, as medidas podem diferir por uma quantidade fixa. Antes de examinar o gráfico, defina quais diferenças são aceitáveis para a sua aplicação. Compare os dois limites com essa tolerância. Um viés pequeno pode ocultar grandes diferenças individuais.

Se as diferenças tiverem distribuição aproximadamente normal e a média e a dispersão se mantiverem estáveis em toda a faixa de medição, os limites estimam o intervalo que deve conter cerca de 95% das diferenças individuais. Já o intervalo de confiança do viés indica a incerteza da média estimada. Amostras pequenas podem gerar estimativas imprecisas. Investigue tendências ou um padrão de pontos que se abre em leque. Medições repetidas no mesmo objeto exigem uma análise que considere a dependência entre elas.
