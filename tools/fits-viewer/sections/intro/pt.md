## Abrir uma imagem FITS

Selecione **Abrir arquivo FITS** ou arraste um arquivo `.fits`, `.fit` ou `.fts` para o visualizador. FITS é um formato padrão para armazenar observações astronômicas. Um arquivo pode conter várias unidades de cabeçalho e dados (HDUs), como uma imagem científica, uma imagem de incerteza ou uma tabela. Selecione **Experimentar um exemplo** para abrir uma observação do telescópio espacial Hubble. Seu próprio arquivo permanece no navegador. [Exemplo Hubble NICMOS da NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Ajustar o intervalo de tons de cinza

**Intervalo automático** estima os pontos preto e branco a partir dos percentis 1 e 99 dos pixels exibidos. Para um intervalo mais amplo, selecione **Intervalo completo**. Digite seus próprios valores de **Ponto preto** e **Ponto branco** para destacar detalhes em um intervalo mais estreito. Esses valores usam a escala de pixels definida por `BSCALE` e `BZERO`, quando presentes. Com **Linear**, variações iguais no valor dos pixels produzem passos iguais de brilho. **Asinh** dá mais espaço às estruturas tênues enquanto comprime os valores mais brilhantes.

## Examinar um cabeçalho FITS ou cubo de imagens

Escolha uma **HDU** para alternar entre os dados primários e as extensões. Abra **Cabeçalho FITS** para buscar detalhes da observação e metadados como `OBJECT`, `EXPTIME`, `BUNIT` ou palavras-chave WCS. Use **Plano da imagem** para percorrer um cubo tridimensional. A prévia oferece suporte a dados de imagem FITS não comprimidos de duas e três dimensões. Imagens grandes são amostradas para a prévia. Tabelas e HDUs comprimidas em blocos podem ser examinadas pelos respectivos cabeçalhos. [Padrão do formato FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
