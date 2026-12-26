## Como criar um diagrama de Sankey a partir de uma planilha?

Copie três colunas do Excel ou do Google Planilhas sem a linha de cabeçalho e cole os dados aqui. Coloque a origem na primeira coluna, o destino na segunda e o valor na terceira. Use a mesma unidade em todos os fluxos, como reais por mês ou quilowatts-hora por ano.

Você também pode digitar `Salário [3200] Orçamento` para direcionar 3.200 de “Salário” para “Orçamento”. Para unir fluxos em um mesmo nó, repita o nome exatamente como foi escrito, respeitando maiúsculas e minúsculas. Os fluxos com a mesma origem e o mesmo destino são somados.

## O que indica a largura de um fluxo?

Quanto mais larga a faixa, maior o valor. No exemplo, “Salário” e “Renda extra” somam **4.000**. A categoria “Moradia” recebe 1.600 e “Poupança” recebe 800. Por isso, a faixa de “Moradia” tem o dobro da largura da faixa de “Poupança”. Os outros 1.600 se dividem entre “Dia a dia” e “Viagens”.

A tabela subtrai as saídas das entradas. Um saldo positivo em um nó intermediário indica que parte do valor recebido ainda não tem destino. Se você remover a linha de “Viagens”, por exemplo, sobram **500** em “Orçamento”. Confira se falta alguma linha ou adicione um destino para o valor restante. É normal que uma origem tenha apenas saídas e um destino final tenha apenas entradas.

## Por que o diagrama indica um ciclo?

O diagrama acompanha os fluxos da esquerda para a direita. Um caminho que volta a um nó anterior forma um ciclo. Se a mesma conta aparecer em períodos diferentes, dê um nome distinto a cada etapa, como “Saldo de janeiro” e “Saldo de fevereiro”.

Confira os valores antes de exportar. Use PNG para slides ou SVG para imprimir o diagrama em vários tamanhos em um relatório. Os dois arquivos incluem o diagrama inteiro, independentemente do nível de zoom na prévia.
