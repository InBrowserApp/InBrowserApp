## Reúna ícones SVG em um único sprite

Escolha dois ou mais arquivos SVG ou teste o exemplo. O gerador coloca cada ícone em um elemento `<symbol>` e atribui um ID único a partir do nome do arquivo. Ele mantém o viewBox e a proporção de cada ícone e renomeia as referências internas para manter degradês, máscaras e caminhos de recorte separados. Confira as prévias e remova os ícones que você não quer incluir.

## Baixe o sprite e reutilize os ícones em HTML

Baixe `sprite.svg` e coloque o arquivo no mesmo site que o seu HTML. Use o botão de copiar ao lado de um ícone para obter um elemento `<svg>` com uma referência `<use>` como `sprite.svg#home`. Ajuste o caminho do arquivo, a largura e a altura para sua página. O código copiado marca o ícone como decorativo. Se o ícone tiver significado próprio, dê um rótulo de texto ao SVG externo e remova `aria-hidden`.

## Prepare os SVGs para um conjunto de ícones reutilizáveis

Use ícones SVG independentes com um `viewBox` ou com dimensões explícitas. Regras estáticas de CSS podem ser aplicadas diretamente aos elementos que elas estilizam. Se os estilos dependem de media queries ou de interações, converta o ícone em atributos SVG estáticos ou estilos inline antes de adicioná-lo. Scripts, metadados do editor e HTML incorporado são omitidos. Os arquivos são processados no seu navegador.
