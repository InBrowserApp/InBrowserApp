## Exportar destaques e notas do Kindle para Markdown

Se o Kindle armazenar um arquivo `My Clippings.txt`, conecte-o por USB e procure na pasta documents. Copie o arquivo para o computador e abra-o aqui. O nome pode variar conforme o idioma do dispositivo. Você também pode começar colando algumas entradas completas.

Escolha um livro ou mantenha todos selecionados. Copie o Markdown para uma nota ou salve o arquivo `.md` em um cofre do Obsidian. Para conferir a renderização, cole o resultado na [prévia de Markdown](/pt/tools/markdown-previewer/).

## Como as entradas são agrupadas

Cada bloco começa com a linha do livro, seguida de uma linha iniciada por hífen que geralmente contém uma posição e uma data. Dez sinais de igual (`==========`) separam as entradas. Por exemplo, um recorte intitulado `Field Notes (A. Reed)` com o texto `Look for the tide line.` produz o título `## Field Notes (A. Reed)`, os metadados originais como item de lista e a citação `> Look for the tide line.`.

A linha completa do livro, incluindo o autor quando presente, identifica o grupo. Os livros aparecem na ordem em que são encontrados pela primeira vez. Em cada livro, são mantidos a ordem do arquivo, as entradas repetidas e os marcadores sem texto. Os metadados permanecem no idioma original, então mudar o idioma do dispositivo não exige traduzir datas ou posições.

## Por que um destaque pode estar ausente

Verifique primeiro o arquivo de origem. Ele pode ser anterior aos seus destaques mais recentes ou conter um aviso de limite de recortes da editora. O conversor lê apenas esse arquivo local e não pode recuperar texto ausente nem sincronizar sua conta Amazon. Um caderno exportado em HTML ou uma tabela CSV usa outro formato.

Se faltar o título ou a linha de metadados em um bloco, confira os números de bloco informados no arquivo original. Conte os blocos não vazios a partir de 1. A pontuação Markdown recebe escape quando necessário para impedir que o texto vire formatação. Revise notas privadas antes de compartilhar um arquivo ou [convertê-lo em PDF](/pt/tools/markdown-to-pdf-converter/).
