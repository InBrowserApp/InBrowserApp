## Como inverter as cores de uma imagem

Escolha um PNG, JPEG ou WebP estático, solte-o aqui ou cole uma imagem da área de transferência. Compare o original com o negativo e baixe o PNG invertido nas dimensões originais em pixels. O processamento permanece no navegador.

Use para transformar uma captura escura em uma impressão clara, inverter desenhos de linha em preto e branco ou visualizar um negativo preto e branco digitalizado. Todas as cores mudam. Para ajustar apenas uma cor, use o [substituidor de cores de imagem](/pt/tools/image-color-replacer/).

## O que acontece com cada pixel?

Para cada canal vermelho, verde e azul, subtraia seu valor de 8 bits de 255. Preto vira branco, vermelho vira ciano e `RGB(32, 100, 220)` vira `RGB(223, 155, 35)`. A imagem mantém a mesma orientação.

A opacidade permanece igual. Áreas totalmente transparentes continuam invisíveis. A conversão de cores do navegador e o arredondamento nas bordas translúcidas podem alterar ligeiramente os valores RGB. O PNG contém os pixels renderizados. Os metadados originais da câmera não são copiados.

## Posso transformar um negativo de filme em positivo?

Inverter uma digitalização monocromática gera uma imagem positiva. Filmes coloridos costumam ter uma máscara laranja que a inversão simples não consegue corrigir. Para uma digitalização monocromática com pretos desbotados, ajuste [brilho e contraste](/pt/tools/image-brightness-contrast/) após a inversão.

Use arquivos de até 64 MiB e 16 megapixels, sem ultrapassar 8192 pixels por lado. Para arquivos maiores, [redimensione a imagem](/pt/tools/image-resizer/) primeiro.
