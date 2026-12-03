## Confira o desenho para corte a laser antes de enviar

Abra um SVG ou DXF ASCII para inspecionar os contornos vetoriais que pretende cortar. A prévia marca as extremidades abertas e os segmentos de reta duplicados, mostra a largura e a altura do desenho e estima o comprimento total de corte. Teste com o suporte de exemplo para ver as marcas antes de conferir seu desenho.

## Entenda as marcas e o comprimento de corte

- **Extremidades abertas** indica os pontos finais que não se conectam a outro segmento. Confira se os contornos de corte, inclusive os de furos e rasgos, estão fechados. Uma linha de gravação pode ficar aberta de propósito.
- **Segmentos duplicados** indica os segmentos de reta com as mesmas extremidades em qualquer sentido. O programa de corte pode passar mais de uma vez pela mesma borda. Confira no editor as linhas que se sobrepõem apenas em parte.
- **Comprimento de corte estimado** soma os segmentos vetoriais desenhados, incluindo os duplicados e os caminhos abertos. As curvas são medidas a partir de sua aproximação. Os deslocamentos da máquina, os trechos de entrada e a compensação da largura do corte dependem da configuração de corte.

Textos, imagens rasterizadas, áreas preenchidas e outros objetos não compatíveis podem ser ignorados. Converta o texto em contornos se ele fizer parte da geometria de corte. Para que o relatório considere só os cortes, exporte seus contornos separadamente das camadas de gravação ou construção.

## Confira a escala do desenho e as dimensões da chapa

A largura e a altura são calculadas a partir da geometria. Uma moldura ou uma linha solta pode aumentar as medidas em relação à peça que você pretende cortar. Use **Comparar com as dimensões da chapa** se souber o espaço disponível na orientação do desenho.

O verificador lê as unidades do DXF quando elas estão declaradas. Se o DXF não informar as unidades, selecione as que usou no editor CAD. As medidas de comprimento em SVG seguem as unidades padrão do formato, com a equivalência de 96 pixels por polegada. Compare uma borda de comprimento conhecido com as medidas exibidas antes de enviar o arquivo.

[Diretrizes da SendCutSend para preparar arquivos](https://sendcutsend.com/guidelines/)
