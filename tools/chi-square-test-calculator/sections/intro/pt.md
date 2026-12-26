## Como verificar se duas variáveis estão associadas

Use uma linha por grupo e uma coluna por resposta possível. Introduza frequências de observações independentes. Cada pessoa ou elemento deve aparecer numa única célula. Omita percentagens, cabeçalhos e totais. Pode colar células diretamente de uma folha de cálculo.

Suponha que duas lojas perguntam, cada uma, a 60 clientes diferentes qual a opção de entrega preferida. As colunas representam, por esta ordem, levantamento, entrega normal e entrega expresso.

```text
30  20  10
10  20  30
```

## Como calcular as frequências esperadas e χ²

Se a loja e a preferência forem independentes, cada frequência esperada é o total da linha multiplicado pelo total da coluna e dividido pelo tamanho da amostra. Aqui cada célula tem uma frequência esperada de 60 × 40 ÷ 120 = **20**. A tabela esperada segue a mesma ordem dos dados introduzidos.

Para cada célula, divida o quadrado da diferença entre as frequências observada e esperada pela frequência esperada. A primeira célula contribui com (30 − 20)² ÷ 20 = 5. A soma das seis contribuições dá **χ² = 20**. Os graus de liberdade são (linhas − 1) × (colunas − 1), ou seja, **2**.

## O que significa o valor p?

Sob a hipótese de independência, a probabilidade aproximada de obter uma estatística pelo menos tão elevada é **0,0000454**. Isto indica uma associação, mas não estabelece uma causa. O V de Cramér descreve a intensidade da associação numa escala de 0 a 1. Neste exemplo é aproximadamente **0,408**.

A calculadora usa o teste de Pearson sem correção de continuidade de Yates, pelo que os resultados de uma tabela 2 × 2 podem diferir dos de programas que a aplicam. Frequências esperadas pequenas tornam a aproximação menos fiável. Para uma tabela 2 × 2 com frequências baixas, considere o teste exato de Fisher. Para comparar as médias de dois grupos em vez de frequências, use o [teste t para duas amostras](../two-sample-t-test-calculator/).
