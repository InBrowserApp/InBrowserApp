## Corrigir caminhos após mover a biblioteca

Uma lista M3U contém locais de arquivos. Ao copiar a lista e a mídia para outro dispositivo, ela pode apontar para uma unidade ou pasta que não existe mais. Abra a lista aqui, escolha o separador usado pelo novo reprodutor e confira os caminhos alterados antes de salvar o arquivo `.m3u8` em UTF-8. Guarde o original até testar a nova cópia.

Por exemplo, uma lista do Windows contém `D:\Audio\Field\Rain.flac`. Defina `D:\Audio` como pasta original, `/mnt/audio` como nova pasta e `/` como separador. A nova entrada será `/mnt/audio/Field/Rain.flac`. Uma entrada em `D:\AudioBooks` permanece intacta, pois o nome da pasta deve corresponder por completo.

## Tornar uma lista M3U portátil

Para guardar a lista na pasta principal da biblioteca, informe apenas a pasta original. Com barras normais, o exemplo vira `./Field/Rain.flac`. Salve a lista ao lado da pasta `Field`. Agora você pode mover toda a árvore de pastas em conjunto, se o reprodutor resolver caminhos relativos a partir do local da lista.

Com os dois campos de pasta vazios, o conversor altera os separadores em todos os caminhos locais. Trocar as barras, por si só, não associa uma letra de unidade do Windows a um ponto de montagem do Linux. A comparação de pastas diferencia maiúsculas de minúsculas e trata os dois tipos de barra como separadores. O conversor não resolve `..` nem verifica se os arquivos existem.

## O que permanece no arquivo?

O conversor preserva comentários, informações de faixa `#EXTINF`, linhas em branco, duplicatas e a ordem das entradas. URLs, inclusive endereços `file://`, permanecem inalteradas. Manifestos de transmissão HLS são excluídos. Nenhuma faixa é copiada, reproduzida ou obtida.

Se um arquivo M3U antigo usar um conjunto de caracteres legado, salve-o primeiro em UTF-8 com o [conversor de codificação de texto](/pt/tools/text-encoding-converter/). Para conferir a nova estrutura, compare o resultado com os caminhos relativos do [gerador de lista de arquivos](/pt/tools/file-list-generator/).
