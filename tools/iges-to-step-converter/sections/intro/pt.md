## Converter um modelo IGES em STEP

Abra um arquivo `.igs` ou `.iges`, ou selecione **Experimentar um exemplo IGES**. O conversor carrega o motor CAD Open CASCADE quando a conversão começa e gera um arquivo `.step`, também conhecido como STP. Selecione **Baixar STEP** para importar o arquivo em um programa CAD ou enviá-lo para alguém que trabalha com STEP. Seu modelo fica no seu dispositivo.

IGES e STEP são formatos neutros de intercâmbio CAD para compartilhar modelos entre programas. O STEP armazena curvas, superfícies, cascas e sólidos que podem ser transferidos como geometria CAD. A exportação se concentra na geometria e na topologia. O histórico de operações CAD e as anotações dos desenhos IGES permanecem no arquivo original.

## Preservar as dimensões reais

O conversor lê a unidade de comprimento declarada no arquivo IGES e grava as coordenadas do STEP em milímetros. Uma peça de 2 polegadas de largura mantém seu tamanho e mede 50,8 mm de largura no arquivo exportado. As superfícies abertas de um arquivo IGES podem ser exportadas como superfícies. Os corpos sólidos transferidos com sucesso continuam como sólidos.

## Inspecionar o STEP convertido

Abra o arquivo baixado no [Visualizador de STEP](../step-viewer/) para conferir a forma e as dimensões totais. Use o [Visualizador de IGES](../iges-viewer/) para examinar o arquivo original antes da conversão. Se precisar de um modelo leve para exibição na web, o [Conversor de STEP para GLB](../step-to-glb-converter/) pode converter o STEP em uma malha. [Documentação do Open CASCADE sobre intercâmbio de dados](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
