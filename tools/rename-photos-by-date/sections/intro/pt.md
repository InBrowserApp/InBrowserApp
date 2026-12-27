## Organize fotos pela data de captura

Selecione fotos JPEG, HEIC, PNG ou TIFF de uma ou mais câmeras. Escolha um formato de data, confira os nomes propostos e baixe o ZIP. Extraia-o em uma nova pasta e ordene pelo nome do arquivo para ver as fotos na ordem de captura. Os arquivos originais permanecem no lugar.

Por exemplo, uma foto chamada `IMG_4081.JPG` tirada em 5 de março de 2024 às 14:07:09 se torna `2024-03-05_14-07-09.JPG`. Ao manter o nome original, você obtém `2024-03-05_14-07-09_IMG_4081.JPG`. Se várias fotos tiverem o mesmo nome, a ferramenta adiciona `_002`, `_003` e assim por diante na ordem de seleção. Nomes longos podem ser encurtados e caracteres problemáticos substituídos para a extração.

## Por que algumas fotos são ignoradas

A ferramenta lê a tag EXIF `DateTimeOriginal` como foi registrada pela câmera, sem converter fusos horários. Verifique se os relógios das câmeras coincidem antes de reunir coleções. A data de modificação de um arquivo pode mudar ao copiá-lo ou editá-lo e por isso nunca é usada como substituta.

Capturas de tela, imagens editadas e fotos de aplicativos de mensagens muitas vezes não têm data e hora de captura completas. Confira um arquivo no [visualizador EXIF](/pt/tools/exif-viewer/) ou use o [renomeador de arquivos em lote](/pt/tools/batch-file-renamer/) para numerar arquivos sem data.

O ZIP contém o conteúdo original dos arquivos, incluindo dados de localização. Se quiser remover essas informações, use o [limpador de metadados de imagem](/pt/tools/image-metadata-cleaner/) nas cópias renomeadas antes de compartilhá-las.
