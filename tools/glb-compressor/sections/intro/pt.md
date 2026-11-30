## Comprimir um modelo GLB no navegador

Abra ou solte um arquivo `.glb` que já inclua todos os recursos, escolha o que deseja comprimir e selecione **Comprimir GLB**. Compare o tamanho original com o tamanho após a compressão e baixe a versão menor. Se as configurações não reduzirem o tamanho, mantenha o arquivo original. Seu modelo fica no seu dispositivo.

**Comprimir geometria** aplica Meshopt aos dados de vértices e índices compatíveis. Isso muda a forma de armazenar os dados e preserva os valores originais, a contagem de triângulos, os materiais e os dados de animação. Se o arquivo já usa compressão de geometria, pode haver pouca margem para reduzir seu tamanho.

## Reduzir o tamanho das texturas incorporadas

**Converter texturas de cor para WebP** pode reduzir o tamanho dos mapas de cor PNG e JPEG incorporados. Diminua a **Qualidade das texturas** para obter um arquivo menor ou defina o **Tamanho máximo das texturas** para reduzir o lado mais longo sem mudar as proporções. Texturas grandes costumam ocupar boa parte de um modelo detalhado.

A conversão para WebP pode alterar os detalhes da imagem. Os mapas de normais, outras texturas de dados e as texturas de cor com máscara alfa mantêm seus formatos. Compare o resultado com a distância e a iluminação que você pretende usar.

## Conferir a compatibilidade com o visualizador

O resultado mostra quais extensões de compressão foram adicionadas. Para abrir um glTF 2.0, o visualizador precisa ser compatível com as extensões usadas no arquivo, como `EXT_meshopt_compression` ou `EXT_texture_webp`. Abra o arquivo baixado no [Visualizador de GLB / glTF](/tools/gltf-viewer/) para conferir o modelo e os materiais antes de compartilhar.
