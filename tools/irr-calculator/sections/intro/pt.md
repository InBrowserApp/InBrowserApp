## Calcular a taxa interna de retorno

Insira o investimento inicial como valor positivo. A calculadora o trata como uma saída no instante zero. Cole os fluxos de caixa líquidos seguintes em ordem, um valor por linha, na mesma moeda. Use um sinal de menos para um desembolso adicional e insira `0` em períodos sem pagamento. Excluir um zero antecipa os pagamentos seguintes e altera o retorno.

Cada linha representa o fim de um período de mesma duração. Pagamentos anuais geram uma TIR anual; pagamentos mensais geram uma TIR mensal. Para anualizar uma taxa mensal, use `(1 + r)^12 − 1`, em que r é a taxa mensal em decimal. Para datas irregulares, use a função XTIR de uma planilha.

## Fórmula e exemplo de TIR

A TIR é a taxa de desconto que torna o valor presente líquido igual a zero. Para um investimento de 1.000 seguido de recebimentos anuais de 300, 400 e 528, a TIR anual é **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Os recebimentos somam 1.228, gerando ganho não descontado de 228. No Excel, coloque `-1000`, `300`, `400` e `528` nas células A1 a A4 e use `=TIR(A1:A4)`. O resultado pode ser negativo. Investir 1.000 e receber apenas 900 um ano depois resulta em −10%.

## Quando existe uma única TIR?

Esta calculadora aceita uma única mudança de sinal, de saídas para entradas, ignorando zeros. Outras mudanças podem gerar mais de uma TIR. Por exemplo, os fluxos `-100, 230, -132` têm duas taxas, 10% e 20%. Use a [calculadora de VPL](/pt/tools/npv-calculator/) para comparar projetos com uma taxa de desconto escolhida, especialmente quando seus tamanhos diferem.

Se você tem apenas valores inicial e final sem pagamentos intermediários, experimente a [calculadora de CAGR](/pt/tools/cagr-calculator/).
