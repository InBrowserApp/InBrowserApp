## Calcule e compare a especificidade de seletores CSS

Cole um seletor ou uma lista separada por vírgulas para ver os pesos lado a lado. Experimente `#app .link, nav a:hover`. Ao comparar vários seletores, o maior peso fica em destaque. Em caso de empate, todos os seletores com o maior peso são destacados.

## Leia as três contagens de especificidade

A primeira contagem corresponde aos seletores de ID. A segunda corresponde aos seletores de classe e de atributo e às pseudoclasses. A terceira corresponde aos seletores de tipo e aos pseudoelementos. Compare as contagens da esquerda para a direita. Por exemplo, `(1, 0, 0)` tem prioridade sobre `(0, 10, 0)` porque a primeira contagem é maior. O seletor universal `*` e os combinadores têm peso zero.

## Leve em conta as pseudoclasses funcionais

`:where()` tem peso zero, incluindo tudo entre os parênteses. `:is()`, `:not()` e `:has()` usam o seletor mais específico da lista de argumentos. `:nth-child()` e `:nth-last-child()` contam a própria pseudoclasse e somam a maior especificidade da lista `of`, se houver uma. Para um seletor aninhado como `& .link`, substitua `&` pela lista da regra pai dentro de `:is()`. Por exemplo, use `:is(#app, .panel) .link` para uma regra aninhada em `#app, .panel`.

## Entenda o papel da especificidade na cascata

A especificidade compara os seletores que correspondem ao mesmo elemento quando as declarações têm a mesma origem, importância e camada da cascata. A proximidade da raiz do escopo e a ordem no código podem desempatar. Use as ferramentas de desenvolvimento do navegador para ver toda a cascata de um elemento, incluindo estilos inline.
