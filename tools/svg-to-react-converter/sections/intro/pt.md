## Converta código SVG em um componente React

Cole o código SVG de uma ferramenta de design ou abra um arquivo `.svg`. Teste o exemplo para ver como um gradiente e um traçado com contorno ficam em React. O conversor mantém o `viewBox`, as formas e as definições do SVG, como gradientes, máscaras e traçados de recorte. Ele usa os nomes de atributos do React, como `className`, `strokeWidth` e `fillRule`, e converte declarações CSS inline em um objeto `style`.

## Escolha JSX ou TSX e use o componente

Dê um nome ao componente, como `ArrowIcon`. Escolha JSX para JavaScript ou TSX para TypeScript com props de SVG tipadas. Copie o código ou baixe um arquivo `.jsx` ou `.tsx`. O componente usa a exportação padrão. Importe-o no seu projeto React e passe props como `className`, `width`, `height` ou `aria-label` para o SVG raiz. O código usa a transformação moderna de JSX.

## Confira os estilos e as referências do SVG

A conversão acontece no navegador. A prévia exibe o SVG como imagem e pode omitir fontes e imagens externas. O componente deixa de fora scripts, manipuladores de eventos inline, metadados do editor e HTML incorporado em `foreignObject`. Os IDs locais e os seletores CSS são mantidos como estão. Use nomes exclusivos se vários SVGs na mesma página tiverem os mesmos IDs ou seletores, ou se você renderizar várias instâncias de um componente que usa IDs.
