## Abrir uma textura DDS ou KTX2

Escolha **Abrir textura** ou arraste um arquivo `.dds` ou `.ktx2` para o visualizador. A barra de ferramentas mostra as dimensões originais em pixels e a codificação da textura. Escolha **Experimentar um exemplo** para ver uma textura com áreas transparentes e semitransparentes. Seu arquivo é processado localmente no navegador.

## Verificar cor e transparência

**Cor** mostra a imagem base com as áreas transparentes sobre um padrão quadriculado, facilitando a identificação de um fundo ou de bordas inesperadas em um sprite de jogo ou recurso 3D. Escolha **Alfa** para ver apenas os valores de opacidade. Preto indica pixels totalmente transparentes, branco indica pixels totalmente opacos e cinza indica opacidade parcial. Uma textura sem transparência aparece branca nessa visualização.

## Quais formatos DDS e KTX2 posso visualizar?

O visualizador oferece suporte a texturas DDS 2D padrão codificadas em DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) ou BGRA8 sem compressão. Para KTX2, são aceitos Basis Universal ETC1S, Basis Universal UASTC e RGBA8. DDS (DirectDraw Surface) é comumente usado em jogos. KTX2 (Khronos Texture 2) é usado em recursos gráficos, incluindo texturas distribuídas com modelos glTF.

A visualização mostra o nível da imagem em resolução máxima. Mapas cúbicos, arrays de texturas, texturas volumétricas e outras codificações, como BC7 DDS e HDR KTX2, não são compatíveis. A visualização requer WebGL 2. Texturas DDS comprimidas também exigem que o navegador ofereça suporte à compressão de texturas S3TC.
