## Como compactar um arquivo em .gz

Escolha um arquivo ou solte-o na área tracejada. A compactação começa automaticamente. Compare os tamanhos e baixe o resultado. Por exemplo, `access.log` torna-se `access.log.gz`. O arquivo original permanece intacto.

Gzip não tem perda. Ao descompactar o arquivo, cada byte é restaurado, incluindo as terminações de linha e a codificação original do texto. O nome do download mantém a extensão original, mas esta ferramenta não inclui o nome do arquivo de origem no cabeçalho gzip. Para abrir um arquivo `.gz`, use o [visualizador de arquivos compactados](/pt/tools/archive-viewer/) ou execute `gunzip access.log.gz` em um terminal.

## Quando o gzip economiza espaço?

Registros, exportações CSV, JSON e arquivos da web costumam conter texto repetido. O gzip usa DEFLATE para codificar sequências repetidas com eficiência. Se um CSV de 10 MB for compactado para 2 MB, você economiza 8 MB, ou 80%. Um arquivo muito pequeno pode aumentar porque o gzip adiciona um cabeçalho e um rodapé. Imagens JPEG, vídeos e arquivos ZIP já são compactados e geralmente diminuem muito pouco.

Os arquivos são processados localmente. O navegador precisa de espaço para o resultado compactado, portanto arquivos muito grandes podem exceder os recursos disponíveis no dispositivo.

## Gzip, ZIP ou TAR.GZ?

Use gzip quando um serviço solicitar um único arquivo `.gz`. Para compartilhar vários arquivos com seus nomes e pastas, use o [criador de ZIP](/pt/tools/zip-creator/). Para criar um arquivo `.tar.gz`, primeiro reúna os arquivos em um arquivo TAR e depois compacte esse arquivo `.tar` aqui. Renomear um arquivo ZIP para `.gz` não o converte.
