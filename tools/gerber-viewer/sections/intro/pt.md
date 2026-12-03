## Confira os arquivos de fabricação da PCB antes de fazer o pedido

Abra o ZIP que pretende enviar ao fabricante ou selecione juntos os arquivos Gerber e Excellon avulsos. O visualizador de Gerber online sobrepõe os arquivos nas coordenadas de exportação. Mantenha o contorno da placa visível e mostre ou oculte as camadas de cobre, máscara de solda, serigrafia e furação para verificar o alinhamento. Use **Ajustar à vista** para enquadrar o desenho inteiro. Depois, amplie e arraste a vista para inspecionar um pad ou furo de montagem.

## Interprete as camadas sobrepostas

- **Contorno da placa.** Indica o corte previsto ao redor da PCB. Compare a largura e a altura com o projeto e confira os recortes internos.
- **Cobre e máscara de solda.** Mostram os elementos de cobre e as aberturas na máscara. Compare as duas camadas do mesmo lado para conferir quais pads ficam expostos.
- **Serigrafia.** Mostra, por exemplo, as referências dos componentes e os símbolos de polaridade. Exiba essa camada junto com a máscara para identificar inscrições sobre pads expostos.
- **Arquivos de furação Excellon.** Mostram onde ficam os furos e rasgos. Confira se as vias coincidem com os respectivos pads e se os furos de montagem estão na posição prevista. Use **Espelhar vista** para inspecionar o outro lado mantendo as camadas alinhadas.

Teste com a placa de exemplo para ver como a furação, o cobre e o contorno se sobrepõem antes de abrir seus arquivos.

## Exporte arquivos Gerber e de furação com a mesma origem

Use Gerber estendido (RS-274X ou X2) para as camadas gráficas e Excellon para os dados de furação. Use a mesma origem nas duas exportações do seu editor de PCB. Se a furação parecer deslocada ou em outra escala, confira a origem de exportação, as unidades e o formato das coordenadas. Depois, reabra os arquivos atualizados. As coordenadas decimais em Excellon evitam ambiguidades quando o cabeçalho do arquivo de furação não informa um formato de largura fixa.

Use esta prévia para inspecionar as camadas exportadas. Execute a verificação das regras de projeto no editor de PCB e use as verificações do fabricante para conferir os requisitos de fabricação.

[Fluxo de trabalho do visualizador Gerber do KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Documentação do formato Gerber da Ucamco](https://www.ucamco.com/en/gerber)
