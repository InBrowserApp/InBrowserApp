## Como desenhar a árvore de dependências de uma frase

Parta do exemplo ou escreva uma frase com espaços entre os tokens, incluindo os sinais de pontuação. Selecione **Usar tokens** para começar a anotação. Cada linha corresponde a um token. A seta vai do núcleo ao elemento dependente e traz o rótulo da relação. A árvore se atualiza à medida que você edita as linhas.

## Como escolher um núcleo e uma relação de dependência

No exemplo `She reads books .`, `reads` é a raiz. Escolha `reads` como núcleo de `She` e digite `nsubj` para indicar a relação de sujeito. Escolha `reads` como núcleo de `books` e digite `obj` para a relação de objeto. Use `punct` para os sinais de pontuação. Uma árvore básica completa tem uma única raiz. Partindo de qualquer outro token, é possível chegar a ela seguindo os núcleos.

## Como reutilizar uma árvore de dependências em CoNLL-U ou SVG

Use **Importar CoNLL-U** para colar uma frase anotada. O editor atualiza as colunas `HEAD` e `DEPREL` das linhas de palavras e mantém os outros campos e os comentários no arquivo baixado. Selecione **Baixar CoNLL-U** para reutilizar a anotação completa ou **Baixar SVG** para inserir o diagrama em uma atividade, um slide ou um documento. O [guia de formato do Universal Dependencies](https://universaldependencies.org/format.html) explica as dez colunas e o significado de cada uma.
