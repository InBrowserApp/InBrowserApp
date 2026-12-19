## Como melhorar a nitidez de uma imagem

Escolha um PNG, JPEG ou WebP estático. Comece em 100% e compare as visualizações original e com nitidez. Selecione **Tamanho real** para examinar letras pequenas, cabelos ou texturas. Role para conferir partes diferentes de uma foto grande. A prévia ajustada pode esconder pequenas mudanças.

Para uma digitalização levemente desfocada, tente primeiro 50%. Aumente a intensidade até os traços ficarem distintos. Se aparecerem halos claros junto às letras escuras, reduza-a. Cada ajuste parte dos pixels originais. O download sempre usa a intensidade selecionada, mesmo durante a comparação com o original.

## O que faz uma máscara de nitidez?

Uma máscara de nitidez subtrai uma cópia suavizada do original e adiciona uma fração dessa diferença a cada canal de cor. Aqui a cópia suavizada usa uma vizinhança ponderada de 3 × 3. Em 100%, um valor de canal 120 com média local 110 passa a 130. Em 50%, passa a 125. Áreas uniformes permanecem iguais.

A nitidez aumenta o contraste local. Ela também pode amplificar ruído e artefatos JPEG. Não recupera detalhes perdidos por desfoque intenso de movimento ou foco errado. Para ajustar a luminosidade ou o contraste geral, experimente [brilho e contraste](/pt/tools/image-brightness-contrast/).

## O que é salvo?

O PNG mantém as dimensões decodificadas e a transparência. Pixels vizinhos transparentes contribuem menos para a média local, evitando que cores ocultas vazem para as bordas. O navegador cria um novo arquivo sem copiar os metadados originais. O limite é de 12 megapixels e 8192 pixels por lado. Para uma saída menor, [redimensione a imagem](/pt/tools/image-resizer/) antes de aplicar nitidez.
