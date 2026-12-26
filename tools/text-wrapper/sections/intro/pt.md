## Inserir quebras de linha por número de caracteres

Cole o texto simples e escolha quantos caracteres cabem em cada linha. As **quebras de linha fixas** são mantidas ao copiar o texto ou baixar o arquivo UTF-8. Em telas estreitas, a prévia tem rolagem horizontal para que cada linha visível corresponda a uma linha do resultado.

Experimente 72 caracteres para o corpo de uma mensagem de commit do Git, 78 para um e-mail em texto simples ou 80 para um README. São referências. A contagem usa caracteres visíveis (grupos de grafemas). Uma letra acentuada ou um emoji de família pode contar como um caractere mesmo com vários pontos de código. Um caractere largo pode ocupar duas colunas no terminal.

## Como o texto é dividido em linhas

Com o limite de 9 caracteres, `one two three` vira `one two` na primeira linha e `three` na segunda. A quebra ocorre de preferência em espaços ou tabulações. Esses caracteres são removidos das extremidades de cada linha e as sequências são substituídas por um único espaço. Isso pode alterar a indentação de código e o alinhamento de tabelas.

Por padrão, as quebras existentes são mantidas. Ao colar um parágrafo de um PDF, ative a opção de unir linhas. Cada quebra isolada vira um espaço e as linhas em branco entre parágrafos são preservadas.

Para manter uma URL ou um identificador longo em uma linha própria, desative a divisão de palavras. Essa linha pode ultrapassar o limite. Para eliminar quebras sem inserir outras, use [Remover quebras de linha](../remove-line-breaks/). Para enviar uma mensagem longa por partes, use o [divisor de texto](../text-splitter/).
