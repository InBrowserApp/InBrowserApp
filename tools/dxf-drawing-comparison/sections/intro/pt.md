## Comparar duas revisões de um desenho DXF

Abra ou solte o DXF ASCII anterior em **Desenho original** e o arquivo mais recente em **Desenho revisado**. A comparação começa assim que os dois arquivos são selecionados. Experimente o par de arquivos de exemplo para ver a revisão de uma placa de montagem com um furo deslocado e uma ranhura adicionada. Os dois desenhos são processados no seu dispositivo.

## Interpretar as diferenças na sobreposição

A geometria adicionada aparece em verde, a removida é tracejada em vermelho e a coincidente fica em cinza. Oculte grupos para distinguir melhor as alterações que se sobrepõem. Amplie e arraste a vista para examinar um detalhe, ou selecione **Ajustar o desenho à vista** para voltar à sobreposição completa. Use **Alterações por camada** para localizar as mudanças. As contagens correspondem às formas e aos segmentos de linha exibidos. Um único objeto CAD pode contribuir com vários segmentos.

## Manter as revisões alinhadas

A sobreposição usa a origem do espaço do modelo e as coordenadas do desenho. Quando os dois arquivos informam suas unidades, o comparador leva em conta a escala de cada unidade. Se algum arquivo não tiver unidade definida, as coordenadas são comparadas nas mesmas unidades de desenho. Quando uma peça é deslocada ou girada, a geometria anterior aparece como removida e a nova como adicionada.

A comparação inclui a geometria 2D visível e compatível no espaço do modelo, como linhas, curvas, blocos, preenchimentos e anotações renderizadas como contornos. Confira os layouts do espaço do papel e as referências externas no seu programa CAD. Use o [Visualizador de DXF](../dxf-viewer/) para inspecionar um único desenho ou converta um desenho do AutoCAD com o [Conversor de DWG para DXF](../dwg-to-dxf-converter/) antes de compará-lo.
