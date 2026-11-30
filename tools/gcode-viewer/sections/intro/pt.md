## Abrir um arquivo G-code de impressão 3D

Clique em **Abrir arquivo G-code** ou solte um arquivo `.gcode`, `.gco` ou `.bgcode` exportado pelo seu fatiador. O visualizador lê o G-code em texto no formato padrão e no formato binário da Prusa, diretamente no navegador. Clique em **Experimentar um exemplo** para explorar uma peça em degraus e ver como as trajetórias mudam de uma camada para outra.

## Conferir camadas e deslocamentos sem extrusão

Arraste para girar a vista 3D ou escolha **Vista superior** para conferir a área ocupada pela peça na mesa de impressão. Mova o controle **Camada de impressão** para ver a impressão até a camada selecionada. Ative **Somente a camada atual** para isolar uma seção transversal. Use a vista superior para conferir se a primeira camada tem os contornos e o preenchimento esperados.

Ative **Mostrar deslocamentos sem extrusão** para ver por onde o bico se move sem depositar filamento, como entre paredes separadas ou ilhas. Oculte os deslocamentos para se concentrar nas trajetórias com extrusão. Clique em **Enquadrar impressão** para voltar a ver a peça inteira depois de ajustar o zoom ou deslocar a vista.

## G-code, BGCODE e arquivos de modelos 3D

O fatiador gera o G-code para uma configuração específica da impressora. O código registra os movimentos da ferramenta na ordem de impressão. Um arquivo BGCODE guarda essas instruções em formato binário. A prévia destaca as trajetórias de extrusão e ajuda a conferir o resultado do fatiamento antes de imprimir.

Para examinar o modelo original antes de fatiar, use o [Visualizador de STL](../stl-viewer/) ou o [Visualizador de 3MF](../3mf-viewer/).
