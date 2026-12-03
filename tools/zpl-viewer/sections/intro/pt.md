## Visualize etiquetas de envio ZPL antes de imprimir

ZPL (Zebra Programming Language) descreve textos, códigos de barras e gráficos que uma impressora térmica deve imprimir. Abra um arquivo `.zpl` ou `.txt` exportado por um sistema de envios ou de estoque, ou cole o código diretamente. Selecione **Carregar exemplo** para experimentar uma etiqueta de envio de 4 × 6 polegadas. Seus arquivos e etiquetas são processados no navegador.

## Ajuste o tamanho da etiqueta e o DPI da impressora

Informe a largura e a altura do rolo em polegadas ou milímetros, selecione a resolução da impressora e escolha **Visualizar etiquetas**. Por exemplo, uma etiqueta de 4 × 6 polegadas a 203 DPI ocupa 812 × 1.218 pontos de impressão. As posições ZPL são expressas em pontos, então o mesmo código pode ocupar um espaço diferente a 300 DPI.

Confira se os códigos de barras e o texto cabem na área branca da etiqueta. Se o conteúdo chegar à borda, confira o tamanho da mídia e a resolução da impressora, além de comandos como `^FO` (origem do campo), `^PW` (largura de impressão) e `^LL` (comprimento da etiqueta). Etiquetas que usam fontes, gráficos ou formatos armazenados apenas na impressora podem aparecer de forma diferente na pré-visualização.

## Converta ZPL em PDF no tamanho da etiqueta

Após conferir a pré-visualização, selecione **Baixar PDF**. O PDF contém uma etiqueta por página, com as dimensões físicas informadas. Ao imprimir, escolha **Tamanho real** ou **100%** para preservar essas dimensões. Se o arquivo tiver várias etiquetas, use os controles de pré-visualização para conferir cada uma antes de baixar.
