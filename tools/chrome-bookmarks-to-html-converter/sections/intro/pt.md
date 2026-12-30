## Transforme um backup do navegador em arquivo para importação

Com uma cópia de um perfil antigo do Chrome ou Edge, você pode transferir os favoritos sem abrir o perfil. Selecione um arquivo `Bookmarks` ou `Bookmarks.bak`, confira a prévia e baixe `bookmarks.html`. A conversão ocorre no dispositivo.

### Qual arquivo escolher?

- Trabalhe com uma cópia. Em uma pasta de perfil do Chromium, como `Default` ou `Profile 1`, procure o arquivo `Bookmarks` sem extensão. Se o navegador estiver aberto, consulte o caminho do perfil em `chrome://version` ou `edge://version`.
- Se existir, o arquivo `Bookmarks.bak` pode conter uma versão anterior. Abra os dois arquivos separadamente para comparar. Só é possível recuperar links ainda presentes no arquivo escolhido.
- Você pode importar diretamente um arquivo exportado em HTML. Para listas de URLs ou planilhas, use o [gerador de HTML de favoritos](../bookmarks-html-generator/).

### Importar o HTML

No navegador de destino, abra o gerenciador de favoritos e escolha a opção de importar de um arquivo HTML. Selecione o arquivo baixado. Importar duas vezes pode gerar duplicatas.

O HTML preserva a hierarquia das pastas e a ordem dos links. Um link em duas pastas permanece nas duas. Apenas links HTTP e HTTPS são incluídos. Entradas malformadas, comandos do navegador, arquivos locais e links com usuário ou senha incorporados são ignorados. Guarde o arquivo com segurança, pois os títulos e URLs podem conter informações privadas. Para conferir os dados em uma planilha, use o [conversor de favoritos para CSV](../bookmarks-to-csv-converter/).
