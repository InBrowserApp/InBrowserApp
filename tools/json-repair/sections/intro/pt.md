## Como corrigir JSON inválido

Cole o texto ou abra um ficheiro UTF-8 e selecione **Reparar JSON**. Compare o resultado com a entrada. Ative **Mostrar alterações** para ver as adições sublinhadas e as remoções riscadas. **Copiar JSON** e **Descarregar JSON** usam sempre o resultado limpo, mesmo quando a comparação está visível. A reparação é executada localmente no navegador.

## Que erros JSON podem ser reparados?

Por exemplo, `{name: 'Ada', active: True,}` torna-se `{"name": "Ada", "active": true}`. A ferramenta coloca as chaves entre aspas, substitui aspas simples por duplas, converte o valor booleano e remove a última vírgula. Também pode remover comentários e delimitadores de blocos de código Markdown, inserir vírgulas em falta e fechar algumas matrizes ou objetos incompletos.

Se uma resposta de API terminar a meio de uma matriz, um parêntese reto de fecho pode torná-la novamente válida. Isso não recupera os registos em falta. Verifique o último elemento na fonte antes de importar o resultado. Se aparecer um número de linha e coluna, verifique esse ponto e o valor anterior no original e tente novamente.

## A reparação altera os meus dados?

O JSON válido permanece inalterado. Um número como `9007199254740993` mantém os seus dígitos porque a ferramenta devolve o texto em vez de o reconstruir a partir de números JavaScript. Outras aplicações podem arredondar identificadores grandes ao ler o ficheiro.

Para uma entrada inválida, o [jsonrepair](https://github.com/josdejong/jsonrepair) infere uma possível correção. A ferramenta verifica se o resultado pode ser analisado como JSON. Uma cadeia de texto também é JSON válido e uma chave repetida pode passar nesta verificação. Reveja os valores e a estrutura antes de os utilizar. Se um sistema exigir campos ou tipos específicos, valide o resultado face ao respetivo JSON Schema.
