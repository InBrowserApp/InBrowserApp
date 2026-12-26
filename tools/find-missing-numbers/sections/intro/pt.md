## Como encontrar falhas na numeração de uma coluna

Cole até 100.000 valores do Excel sem cabeçalho, em qualquer ordem. Use inteiros não negativos de até 30 dígitos, sem prefixos nem separadores de milhar. A vírgula separa itens, então escreva mil como `1000`. A verificação avança de um em um, do mínimo ao máximo, inclusive. **Início** e **Fim** podem ampliar o intervalo sem excluir valores. Campos vazios usam os extremos da lista.

## Exemplo com número de fatura repetido

Em `0012, 0010, 0012, 0015` faltam `0011`, `0013`, `0014`. A segunda ocorrência de `0012` é ignorada. Defina `0009` como início para incluir esse número no resultado. Os zeros à esquerda são mantidos se os números tiverem o mesmo comprimento e pelo menos um tiver sido preenchido com zeros.

Copie um número por linha ou agrupe os consecutivos em intervalos como `0013–0014`. Acima de 50.000 números faltantes, o agrupamento é automático. Formate a coluna de destino como texto antes de colar para preservar zeros à esquerda e IDs longos.

## Um salto significa que falta um registro?

Confira os registros originais. Um número pode ter sido reservado ou uma fatura cancelada. Para códigos com letras ou saltos intencionais, use o [comparador de listas](../list-comparer/) com a lista de referência completa. Para um passo fixo diferente de um, use a [calculadora de sequências](../sequence-calculator/).
