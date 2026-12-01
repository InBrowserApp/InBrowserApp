## Converter um GLB em arquivos glTF separados

Abra um modelo glTF 2.0 binário com a extensão `.glb` ou experimente o exemplo com textura. Escolha **Baixar ZIP do glTF** para salvar o arquivo `.gltf` legível, o buffer `.bin` quando houver e as imagens de textura extraídas. Descompacte o pacote antes de abrir o glTF em um editor ou visualizador. Mantenha os arquivos e a pasta de texturas juntos para que o modelo encontre os recursos.

O glTF com arquivos separados é útil para examinar o JSON da cena, substituir uma textura ou editar e versionar recursos individuais. A conversão preserva a cena, os materiais, as animações e as referências a extensões do modelo original. A geometria binária e os dados de malha compactados mantêm o formato original. O processamento acontece no seu navegador.

## Extrair imagens de textura individualmente

A seção **Texturas extraídas** lista as imagens incorporadas ao GLB. Use **Baixar** ao lado de uma imagem para salvá-la separadamente. A ferramenta preserva os bytes e a codificação originais da imagem, incluindo formatos comuns como PNG e JPEG e formatos de extensões como WebP ou KTX2. Você pode baixar uma imagem KTX2 para usar em um editor compatível mesmo que o navegador não consiga mostrar uma miniatura.

As texturas referenciadas como arquivos externos aparecem em uma lista separada. Mantenha esses arquivos nos caminhos relativos originais ao lado do glTF exportado. Um modelo também pode usar apenas cores de materiais e não conter imagens.

## Abrir o glTF exportado com os arquivos associados

Abra o arquivo `.gltf`, o `.bin` e as texturas juntos no [Visualizador de GLB / glTF](../gltf-viewer/), ou selecione a pasta extraída se houver texturas em subpastas. Por exemplo, um GLB com geometria incorporada e uma textura PNG se torna um documento glTF, um buffer binário de geometria e um arquivo de textura. Use o [Conversor de glTF para GLB](../gltf-to-glb-converter/) para reunir os arquivos separados em um único GLB. [Formato de arquivo glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
