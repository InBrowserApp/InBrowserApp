## Transforme um manuscrito em Markdown ou HTML em um livro digital

Cole um rascunho em Markdown ou HTML ou abra um arquivo `.md`, `.markdown`, `.html` ou `.htm` com codificação UTF-8. Se quiser, informe o título, o autor e o idioma do livro. Selecione **Converter para EPUB** e baixe o livro. O manuscrito permanece no seu dispositivo durante toda a conversão.

## Use títulos de seção e metadados do livro

O conversor considera os títulos que fazem parte da estrutura principal do manuscrito. Cada título do nível mais alto usado nessa estrutura inicia um capítulo. Por exemplo, dois títulos em Markdown iniciados com `#` geram dois capítulos. Os subtítulos iniciados com `##` ficam dentro desses capítulos. O texto anterior ao primeiro título de capítulo é mantido. O EPUB inclui um sumário para ir direto a cada capítulo.

Se deixar o campo de título em branco, o conversor usa o título do HTML ou o primeiro título do documento. Para o idioma do livro, informe um código como `en` ou `zh-CN`. Um documento HTML também pode indicar o idioma com o atributo `lang`.

## O que é mantido no EPUB?

O EPUB tem um layout adaptável ao tamanho da tela e da fonte. Ele mantém a formatação de texto mais comum, as listas, as tabelas, os blocos de código, os links para títulos existentes e as imagens incorporadas compatíveis. Imagens vinculadas a arquivos no disco ou na web, estilos personalizados, scripts e conteúdo multimídia ficam de fora. Quando uma imagem é omitida, seu texto alternativo é mantido se estiver disponível.

Abra o livro no [Leitor de EPUB](/pt/tools/epub-reader/) para conferir a ordem dos capítulos e o layout. Use o [Validador de EPUB](/pt/tools/epub-validator/) para verificar a estrutura do livro antes de compartilhá-lo.
