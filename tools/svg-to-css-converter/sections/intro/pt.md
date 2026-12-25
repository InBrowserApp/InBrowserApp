## Usar um SVG como fundo CSS

Cole um elemento `<svg>`, escolha `background-image` e copie a declaração para uma regra CSS. O conversor adiciona o namespace SVG se a raiz não tiver um. A pré-visualização mostra a imagem original antes de a página aplicar dimensões ou máscaras.

Experimente o ícone de exemplo em um botão. Defina `background-repeat: no-repeat;`, `background-position: center;` e `background-size: 24px 24px;` para mostrar um único ícone centralizado. Mantenha o `viewBox` do SVG para que ele seja dimensionado como esperado.

## Por que a URL de dados contém %23?

Uma URL de dados incorpora a imagem à folha de estilos. A parte após `data:image/svg+xml,` é UTF-8 com codificação percentual. Um `#` literal inicia um fragmento de URL, então uma cor como `#2563eb` se torna `%232563eb`. Aspas e quebras de linha também são codificadas. Use **URL de dados** quando precisar apenas da URL, sem a propriedade CSS ou o invólucro `url()`.

## Alterar a cor do ícone com uma máscara

Um SVG carregado como fundo é uma imagem separada e não herda a cor do texto ao redor. Para um ícone de uma cor só, copie `mask-image` para um elemento com largura e altura. Adicione `background-color: currentColor;`, `mask-size: contain;` e `mask-repeat: no-repeat;`. As áreas opacas revelam a cor do elemento e as transparentes a ocultam.

Ícones pequenos e independentes funcionam melhor. Fontes externas e imagens vinculadas podem não estar disponíveis no modo de imagem. A codificação não remove scripts nem torna seguro inserir SVG não confiável em HTML. Use o [otimizador de SVG](/pt/tools/svg-optimizer/) para reduzir o tamanho da fonte ou o [conversor de arquivo para URI de dados](/pt/tools/file-to-data-uri-converter/) para obter uma URL de arquivo Base64.
