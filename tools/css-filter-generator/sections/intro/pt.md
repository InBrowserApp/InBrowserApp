## Como aplicar filtros CSS a uma imagem

Ajuste os controles na amostra ou escolha um PNG, JPEG ou WebP estático do dispositivo. A imagem permanece no navegador. Alterne para a original para comparar o efeito e copie a declaração para uma regra CSS da imagem. O arquivo original não é alterado.

Para uma miniatura de produto mais viva, experimente `filter: contrast(110%) saturate(125%);`. Para mostrar uma imagem monocromática até passar o cursor, aplique `filter: grayscale(100%);` à imagem e `filter: none;` ao passar o cursor. Mantenha informações importantes visíveis sem passar o cursor em telas sensíveis ao toque.

## Por que a ordem dos filtros importa

O navegador aplica as funções da esquerda para a direita. Por exemplo, `grayscale(100%) sepia(100%)` produz um tom marrom quente. Inverter a ordem resulta em uma imagem em tons de cinza. O gerador usa a ordem mostrada nos controles e omite configurações neutras. Redefinir retorna `filter: none;`.

Brilho, contraste e saturação permanecem inalterados em 100%. Valores maiores aumentam o efeito. A rotação de matiz desloca as cores por um ângulo, enquanto o desfoque usa pixels CSS. Bordas desfocadas podem ultrapassar a imagem. A prévia as recorta no quadro.

## O que um filtro CSS afeta?

Um filtro em um contêiner também afeta seu texto e seus elementos filhos. Aplique-o à própria imagem para manter legendas nítidas. Para desfocar a área atrás de um painel translúcido, use `backdrop-filter` no painel. Efeitos CSS são reversíveis, portanto nunca use desfoque para esconder informações privadas.

Para salvar os pixels ajustados como PNG, use o [ajustador de brilho e contraste](/pt/tools/image-brightness-contrast/). Para mudar o contorno visível, experimente o [gerador CSS clip-path](/pt/tools/css-clip-path-generator/).
