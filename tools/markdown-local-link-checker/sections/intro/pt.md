## Como verificar os links Markdown de uma pasta

Escolha o repositório ou a pasta de documentação que contém os arquivos Markdown e os recursos vinculados. O verificador analisa links e imagens em Markdown, incluindo links por referência e links para títulos do mesmo arquivo. Para cada problema, abra o arquivo de origem indicado para localizar e corrigir o link. O verificador lê os arquivos selecionados no navegador.

## Como funcionam os caminhos relativos e os links para títulos

Um link como `../images/logo.png` é resolvido a partir do arquivo Markdown em que ele aparece. Um caminho que começa com / é resolvido a partir da pasta selecionada, seguindo as regras para links de repositórios do GitHub. Para destinos em Markdown, o verificador confere as âncoras no estilo do GitHub, incluindo os sufixos para títulos repetidos. URLs externas são ignoradas. Se o link aponta para outro tipo de arquivo, o verificador confirma se o arquivo existe.

## Como corrigir links Markdown quebrados

Confira se os nomes dos arquivos e das pastas estão escritos corretamente, incluindo maiúsculas e minúsculas. Use `%20` para representar um espaço no destino de um link. Se um título estiver ausente, verifique se o trecho depois de `#` corresponde ao título do arquivo Markdown de destino. Se um link apontar para fora da pasta selecionada, escolha a pasta raiz do projeto que contém o destino e verifique novamente.
