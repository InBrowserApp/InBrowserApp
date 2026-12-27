## Como calcular o risco relativo a partir de uma tabela 2×2

Compare dois grupos independentes observados durante o mesmo período. Insira o número de eventos na primeira coluna e o número sem o evento na segunda. Conte cada observação uma vez. O grupo B é a referência. Você pode colar duas linhas de uma planilha sem rótulos ou totais. Os cálculos permanecem no seu navegador.

Por exemplo, suponha que 20 de 100 pedidos do depósito A chegaram atrasados, contra 10 de 100 do depósito B. Carregue o exemplo ou cole estas contagens.

```text
20 80
10 90
```

O risco de entrega atrasada é de 20% em A e 10% em B. O risco relativo é 2, portanto uma entrega atrasada foi duas vezes mais provável em A. A diferença absoluta é de 10 pontos percentuais. Ao trocar as linhas, a razão de riscos é 0,5 e a diferença é de −10 pontos percentuais.

## Razão de riscos e odds ratio

O risco divide o número de eventos pelo total do grupo. As odds dividem os eventos pelos casos sem evento. No exemplo, a odds ratio é `(20/80)/(10/90) = 2.25`. As odds são 125% maiores, enquanto o risco é 100% maior. As duas razões podem diferir bastante para eventos frequentes.

Se as observações foram selecionadas pelo desfecho, como em um estudo caso-controle, as proporções das linhas geralmente não estimam os riscos populacionais. Use a odds ratio nesse desenho. Para observações pareadas nos mesmos indivíduos, considere o [teste de McNemar](../mcnemar-test-calculator/).

## Como interpretar os intervalos de confiança de 95%

A calculadora usa o método logarítmico de Katz para o risco relativo e o de Woolf para a odds ratio amostral. Cada intervalo é calculado na escala logarítmica e depois transformado de volta. No exemplo, os intervalos aproximados vão de 0,987 a 4,05 para RR e de 0,994 a 5,09 para OR. Ambos incluem 1, então os dados são compatíveis com ausência de diferença apesar das estimativas pontuais.

Uma célula com zero impede os dois intervalos. A calculadora mantém as contagens originais sem adicionar 0,5. Para pequenas amostras independentes, o [teste exato de Fisher](../fishers-exact-test-calculator/) fornece um teste exato de associação. Para estimar uma única taxa de eventos, use a [calculadora de intervalo de confiança](../confidence-interval-calculator/).
