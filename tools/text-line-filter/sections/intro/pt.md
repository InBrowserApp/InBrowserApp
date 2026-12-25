## Como manter ou remover linhas que contêm texto

Cole um log, uma coluna de IDs de pedidos ou uma lista de caminhos. Digite o texto procurado e escolha **Manter** para extrair as linhas correspondentes ou **Remover** para excluí-las. O original permanece intacto. Copie o resultado ou salve-o como arquivo de texto UTF-8.

Por exemplo, procure `error` nestas três linhas.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

A busca padrão mantém as duas últimas linhas porque `error` também aparece em `errors`. Procure `ERROR` com **Diferenciar maiúsculas e minúsculas** ativado para manter apenas a linha de tempo esgotado.

## Encontrar texto no início ou no fim de uma linha

Escolha **Remover**, **Começa com** e `#` para remover linhas de comentário. Um espaço antes de `#` impede a correspondência. Escolha **Manter**, **Termina com** e `.pdf` para manter caminhos de arquivos PDF. O ponto é literal e um espaço após a extensão faz diferença.

O filtro preserva a ordem, os espaços e as duplicatas das linhas selecionadas. Linhas em branco contam, mas uma quebra de linha final não adiciona outra linha. Para remover duplicatas ou ordenar o resultado, use [Ordenador de linhas de texto](/pt/tools/text-line-sorter/).
