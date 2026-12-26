## Gerar números sequenciais para uma planilha

Informe o início, o fim e o passo. Mantenha **Nova linha** para colar um número por linha em uma coluna. Escolha **Tabulação** para uma linha com várias colunas. A vírgula adiciona uma vírgula e um espaço entre os itens de uma lista na mesma linha.

Para números de série, informe `007` como início, `012` como fim e `2` como passo. Adicione `INV-` como prefixo e `.txt` como sufixo. A lista contém `INV-007.txt`, `INV-009.txt` e `INV-011.txt`. Cada nome é texto. O download salva todos em um arquivo TXT.

## Por que o último número às vezes não aparece?

O fim é um limite. Ele só aparece quando um passo chega até ele. De 10 até 1 com passo 2, o resultado é `10, 8, 6, 4, 2`. Mantenha o passo positivo nos dois sentidos. Limites iguais geram um item.

## Manter zeros à esquerda ao colar

Zeros à esquerda em qualquer limite definem o número mínimo de dígitos. Use `001` para três dígitos ou `1` para começar sem preenchimento. Formate as células de destino como texto antes de colar para preservar os zeros.

Para numerar linhas existentes, use [Adicionar números de linha](/pt/tools/add-line-numbers/). Para valores aleatórios, use o [gerador de números aleatórios](/pt/tools/random-number-generator/).
