## Quantos visitantes são necessários para um teste A/B?

Use uma taxa de conversão recente para A. Para B, introduza a taxa que representa a menor alteração que vale a pena detetar. Se 10% dos visitantes se registam e um aumento relativo de 20% justificaria o lançamento, introduza 10 e 12. O efeito mínimo detetável (MDE) é de **2 pontos percentuais**. Também pode usar um objetivo inferior.

Com significância de 5% e poder de 80%, este exemplo precisa de cerca de **3.841 visitantes por variante**, ou 7.682 no total. Com 1.000 novos visitantes elegíveis por dia entre as duas variantes, reserve pelo menos 8 dias para inclusão. Conte cada visitante apenas uma vez. Deixe o tráfego diário vazio se só precisar do tamanho da amostra.

## O que significam poder e significância

Com poder de 80%, cerca de 80 em cada 100 testes comparáveis detetariam uma diferença se as taxas reais correspondessem aos dois valores introduzidos. Um nível de significância de 5% significa cerca de 5 falsos positivos em 100 testes quando as taxas são iguais. Aumentar o poder, baixar o nível de significância ou procurar uma alteração menor exige mais tráfego.

A estimativa pressupõe um resultado binário por visitante independente, atribuição aleatória em proporções iguais e tamanho de amostra fixo. Dê tempo aos visitantes para converterem após a inclusão e considere os padrões semanais de tráfego. Verificar os resultados repetidamente e parar no primeiro valor p pequeno aumenta a taxa de falsos positivos. Após recolher as observações previstas, use a [calculadora de significância de testes A/B](../ab-test-significance-calculator/).

## Fórmula do tamanho da amostra para duas proporções

Sejam `a` e `b` as duas taxas como proporções e `m = (a + b) / 2`. Para cada variante, arredonde a expressão seguinte para o número inteiro de visitantes acima.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Os quantis da normal padrão são tomados em `1 − α/2` para z₁ e no poder pretendido para z₂. Esta aproximação normal bilateral não usa correção de continuidade. Se um grupo tiver menos de 10 conversões ou não conversões esperadas, a estimativa não é apresentada. Para a precisão de uma única proporção de inquérito, use a [calculadora de tamanho de amostra para inquéritos](../survey-sample-size-calculator/).
