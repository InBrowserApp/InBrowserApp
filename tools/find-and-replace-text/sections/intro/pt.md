## Como substituir todas as ocorrências

Cole o texto original e digite uma palavra, frase ou várias linhas em **Localizar**. Digite o novo texto em **Substituir por**. A contagem de ocorrências e o resultado são atualizados enquanto você digita. Confira a prévia e copie o resultado. O texto original permanece no lugar enquanto você testa substituições diferentes.

- **Atualizar links.** Localize `old.example` e substitua por `new.example` para mudar o domínio em uma lista de URLs sem alterar os caminhos. O ponto corresponde apenas a um ponto.
- **Remover uma etiqueta repetida.** Localize `TODO: ` incluindo o espaço e deixe a substituição vazia. Inclua também a quebra de linha se quiser remover uma linha inteira e seu separador.
- **Inserir um preço.** Substitua `[price]` por `$10`. Colchetes e sinais de dólar são caracteres comuns. Para inserir uma quebra de linha, pressione Enter no campo.

## Quais ocorrências são alteradas?

**Diferenciar maiúsculas de minúsculas** fica ativado por padrão. Desative para substituir tanto `Blue` quanto `blue`. As ocorrências podem estar dentro de palavras maiores, então procurar `blue` também encontra o início de `blueberry`. A busca avança da esquerda para a direita sem sobreposição. Substituir `aa` por `X` em `aaa` resulta em `Xa`. A ferramenta nunca procura novamente no texto inserido.

Para palavras inteiras, padrões ou grupos de captura, use o [testador e substituidor de expressões regulares](/pt/tools/regex-tester-replacer/). Para examinar as alterações lado a lado, compare o original e o resultado em [Comparar textos](/pt/tools/text-diff/).
