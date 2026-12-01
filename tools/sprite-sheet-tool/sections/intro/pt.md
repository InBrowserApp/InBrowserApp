## Empacote sprites PNG em um atlas de texturas

Abra **Empacotar sprites** e adicione imagens PNG estáticas separadas. Os sprites podem ter tamanhos diferentes. A ferramenta os posiciona próximos uns dos outros e mantém as dimensões originais em pixels, a transparência e a orientação. Ajuste **Espaço entre sprites (px)** para deixar espaço entre sprites vizinhos e confira a prévia e as dimensões do atlas.

## Divida uma folha de sprites por grade ou coordenadas

Abra **Dividir folha** e escolha um atlas PNG. Para células de tamanho igual, use **Grade** e informe o número de linhas e colunas. Inclua o espaço entre as células e a margem externa que já existem na imagem. Confira os contornos desenhados antes de salvar. Se os sprites estiverem dispostos de forma irregular, mude para **JSON do atlas** e adicione as coordenadas correspondentes, por exemplo com um arquivo gerado pela ferramenta. O formato JSON Hash aceito descreve sprites sem rotação nem recorte.

## Salve o atlas ou os PNGs extraídos

Use **Baixar atlas em ZIP** para baixar o atlas PNG e o JSON correspondente juntos. O JSON registra as coordenadas e dimensões em pixels para que um motor de jogos compatível localize cada sprite pelo nome. **Baixar sprites em ZIP** salva um PNG por área, com nomes que vêm do JSON ou da ordem de leitura da grade. As folhas de sprites estáticas são processadas no próprio navegador.
