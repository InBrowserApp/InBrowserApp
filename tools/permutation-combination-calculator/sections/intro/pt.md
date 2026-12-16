## Quando a ordem importa?

Digite o número de itens distintos **n** e quantos deseja selecionar **r**. Os dois resultados são atualizados enquanto você digita. Para decidir qual usar, pergunte se trocar dois itens selecionados muda o resultado.

- **Combinações (nCr).** Escolha 3 pessoas entre 10 para uma equipe. As mesmas três pessoas formam uma única equipe em qualquer ordem. Há **120** equipes possíveis.
- **Arranjos (nPr).** Entregue ouro, prata e bronze a 3 das mesmas 10 pessoas. Trocar ouro e prata muda o resultado. Há **720** pódios possíveis.

Sem repetição, há 10 escolhas para o primeiro lugar, 9 para o segundo e 8 para o terceiro. Isso dá `10 × 9 × 8 = 720`. Cada equipe aparece em `3! = 6` ordens, então dividir por 6 dá 120. Em geral, `nPr = n! / (n − r)!` e `nCr = nPr / r!`. O ponto de exclamação indica um fatorial, com `0! = 1`.

## E se um item puder ser escolhido mais de uma vez?

Ative **Permitir repetição** para reutilizar itens. Um código de três dígitos usando os algarismos de 0 a 9 tem `10³ = 1000` possibilidades, incluindo 000. Para escolhas ordenadas, a fórmula é `n^r`. Para escolhas não ordenadas, como três bolas entre dez sabores de sorvete, use `C(n + r − 1, r)`. Isso dá `C(12, 3) = 220` combinações de sabores.

Selecionar zero itens dá uma possibilidade: a seleção vazia. Todos os resultados são números inteiros exatos. Copie qualquer resultado para manter todos os dígitos. Para calcular a probabilidade de um número específico de sucessos em tentativas independentes, use a opção binomial na [calculadora de distribuições de probabilidade](/pt/tools/probability-distribution-calculator/).
