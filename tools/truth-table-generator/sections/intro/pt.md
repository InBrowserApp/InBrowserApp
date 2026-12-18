## Gere uma tabela verdade a partir de uma fórmula

Digite uma expressão usando letras individuais de A a Z. Maiúsculas e minúsculas representam a mesma variável. O gerador lista todas as combinações com colunas em ordem alfabética, `0` para falso e `1` para verdadeiro. Com n variáveis distintas há 2ⁿ linhas; três variáveis produzem oito linhas.

Por exemplo, `P → Q` só é falsa quando P é verdadeira e Q é falsa. Carregue o exemplo `(P → Q) ↔ (¬P ∨ Q)`. Os dois lados coincidem em cada linha, portanto o resultado é sempre verdadeiro. Mostre as colunas intermediárias para compará-los. Copie as colunas visíveis como texto separado por tabulações para colar em uma planilha.

## Operadores lógicos e ordem de avaliação

Use os botões ou digite os atalhos abaixo, da maior para a menor precedência.

- **Negação** — `¬`, `!`, `~` ou `NOT` inverte o valor lógico.
- **Conjunção** — `∧`, `&`, `&&` ou `AND` exige que ambas as entradas sejam verdadeiras.
- **OU exclusivo** — `⊕`, `^` ou `XOR` é verdadeiro quando as entradas diferem.
- **Disjunção** — `∨`, `|`, `||` ou `OR` exige ao menos uma entrada verdadeira.
- **Implicação** — `→`, `->` ou `=>` só é falsa com premissa verdadeira e conclusão falsa.
- **Equivalência** — `↔`, `<->`, `<=>` ou `IFF` é verdadeira quando os valores coincidem.

Parênteses alteram a ordem. A implicação associa à direita: `P → Q → R` significa `P → (Q → R)`. Separe operadores escritos das letras com espaços. Escreva `A AND B` em vez de `AB`.

## Como ler o resultado

Uma **tautologia** como `P ∨ ¬P` é sempre verdadeira. Uma **contradição** como `P ∧ ¬P` é sempre falsa. Uma **contingência** como `P ⊕ Q` tem linhas verdadeiras e falsas.

Se você já tem os valores de saída e quer uma expressão mais simples, use o [solucionador de mapas de Karnaugh](/pt/tools/karnaugh-map-solver/). Para testar um circuito com portas e interruptores, experimente o [simulador de circuitos lógicos](/pt/tools/logic-circuit-simulator/).
