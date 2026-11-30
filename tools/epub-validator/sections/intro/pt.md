## Verifique um EPUB antes de compartilhar ou publicar

Escolha um arquivo `.epub` ou arraste-o para a área de seleção para verificar a estrutura e o conteúdo no navegador. O validador aceita EPUB 2 e EPUB 3 e verifica o contêiner ZIP, os metadados do pacote, a ordem de leitura, a navegação e as referências a recursos como imagens. Você pode verificar um manuscrito inédito sem enviar o livro.

## Como ler o relatório de validação

Comece pelos erros fatais e pelos demais erros. Depois, revise os avisos. Cada mensagem traz um código e uma descrição, além do arquivo, da linha e da coluna quando o validador consegue localizá-los. Os detalhes do diagnóstico aparecem em inglês. Por exemplo, se uma mensagem aponta para uma referência a uma imagem em `chapter.xhtml`, abra o capítulo e confira o caminho da imagem.

Baixe o relatório completo em JSON para compartilhá-lo com a equipe editorial ou manter um registro da verificação. Depois de fazer as correções no editor de livros digitais, use **Verificar outro EPUB** para conferir a versão revisada.

## Prepare um EPUB para distribuição

Um relatório sem erros nem avisos serve como primeira verificação. Esta ferramenta usa EPUBCheck-TS, uma implementação que roda no navegador. Para verificar formalmente a conformidade, execute o [EPUBCheck oficial do W3C](https://www.w3.org/publishing/epubcheck/) e consulte os requisitos da distribuidora. A validação verifica o formato EPUB. Abra o livro no [Leitor de EPUB](/pt/tools/epub-reader/) para conferir o layout e a ordem de leitura. Avalie a acessibilidade separadamente.
