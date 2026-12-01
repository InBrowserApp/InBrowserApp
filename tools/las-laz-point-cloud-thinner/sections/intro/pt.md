## Como abrir uma nuvem de pontos LAS ou LAZ

Abra um arquivo `.las` ou `.laz` de um levantamento LiDAR, voo de drone ou escaneamento 3D. LAZ é a forma compactada de LAS. A contagem de pontos originais aparece antes do início da amostragem. Use o terreno de exemplo para testar os dois métodos na mesma nuvem.

## Como escolher um método para reduzir o número de pontos

**Manter um a cada N pontos** faz a amostragem na ordem em que os pontos estão gravados. O valor 4 mantém o primeiro ponto e depois um a cada quatro. Use este método para obter uma redução previsível e preparar uma nuvem menor para análise ou visualização.

**Manter um ponto por voxel** agrupa os pontos em uma grade tridimensional. O método mantém o primeiro ponto original em cada cubo ocupado. Voxels maiores removem mais pontos em áreas densas. Informe o tamanho nas unidades de coordenadas do arquivo. Por exemplo, um tamanho de 1 representa um cubo com um metro de lado quando as coordenadas de origem estão em metros.

## Como exportar a nuvem de pontos reduzida como LAS

Compare as contagens de pontos mantidos e removidos e baixe o resultado como um arquivo `.las` sem compressão. A exportação mantém as coordenadas originais, a classificação, a intensidade, as cores disponíveis e os atributos adicionais dos pontos selecionados. Ela preserva o sistema de referência de coordenadas de origem, quando presente, e recalcula as contagens de pontos e os limites da nuvem. O LAS resultante pode ser maior que o LAZ compactado de origem.

## Arquivos LAS e LAZ compatíveis

A ferramenta aceita LAS 1.0 a 1.4 com os formatos de ponto 0–3 e 6–8. Arquivos com formatos de ponto que contêm dados de forma de onda exigem um fluxo de trabalho compatível com esses dados. Se o seu arquivo usar o modo de compatibilidade do LASzip, exporte-o primeiro no formato de ponto LAS nativo. A amostragem é executada no seu dispositivo. Nuvens maiores levam mais tempo para processar. Você pode cancelar a operação e alterar as configurações de amostragem a qualquer momento.
