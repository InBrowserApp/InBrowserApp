## Exporte metadados de fotos para uma planilha

Selecione várias fotos originais ou solte-as juntas. Confira a tabela, escolha se deseja incluir coordenadas GPS e baixe o CSV em UTF-8. Cada arquivo recebe uma linha na ordem de seleção, mesmo quando dois têm o mesmo nome. No Excel ou em outra planilha, filtre por modelo de câmera ou ordene por data de captura.

## Como ler as configurações no CSV

A data da captura vem da etiqueta EXIF `DateTimeOriginal`. O horário `2025:04:12 16:30:00` é gravado como `2025-04-12 16:30:00`, sem conversão de fuso horário. A data de alteração do arquivo nunca é usada como substituta.

O tempo de exposição é dado em segundos. Uma velocidade de 1/250 s vira `0.004`. Uma foto em f/2.8 com lente de 50 mm tem número f `2.8` e distância focal `50`. Marca, modelo, lente, ISO e tamanho em bytes aparecem em colunas separadas.

## Por que algumas células estão vazias?

Uma imagem legível pode não ter algumas ou todas as etiquetas selecionadas. Capturas de tela e aplicativos de mensagens frequentemente omitem dados EXIF. Um arquivo ilegível pode estar danificado ou em formato não compatível. Ambos permanecem no CSV para comparar a lista com os originais. Use o [visualizador EXIF](../exif-viewer/) para examinar um arquivo em detalhe.

As coordenadas ficam desativadas por padrão. Ative-as apenas se quiser compartilhar os locais registrados. O CSV usa graus decimais e valores negativos para sul e oeste. Confira também os nomes e horários antes de compartilhar. Para remover metadados das próprias fotos, use o [limpador de metadados de imagem](../image-metadata-cleaner/).
