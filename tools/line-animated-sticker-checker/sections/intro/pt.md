## Como verificar uma figurinha animada do LINE

Escolha um PNG animado para ver quais requisitos ele atende e quais valores precisam de atenção. Selecione **Reproduzir animação** para ver a figurinha em movimento e **Mostrar o primeiro quadro** para ver a imagem estática. As verificações são feitas no navegador.

## Requisitos de APNG para figurinhas animadas do LINE

- **Formato e tamanho.** Envie um `.png` animado de até 1 MB em RGB ou RGBA. A área da figurinha pode medir até **320 × 270 px** e pelo menos um dos lados deve ter **270 px** ou mais. Um arquivo de 320 × 240 px atende a essa regra. Um de 256 × 256 px fica abaixo do mínimo.
- **Quadros e duração.** Use **de 5 a 20 quadros** e **de 1 a 4 reproduções**. Cada reprodução deve durar exatamente 1, 2, 3 ou 4 segundos, e o total deve ficar dentro de 4 segundos. Por exemplo, 10 quadros de 100 ms somam um segundo por reprodução, o que dá quatro segundos em quatro reproduções. Inclua pelo menos dois quadros visivelmente diferentes.
- **Fundo transparente.** A ferramenta procura pixels totalmente transparentes em cada quadro exibido. Use a prévia para conferir se a área ao redor da ilustração está transparente. O LINE mostra o primeiro quadro como imagem estática na loja de figurinhas. Escolha um quadro que faça sentido por si só.

As verificações valem para uma figurinha individual. Para a imagem principal, o ícone da aba de conversa, o conjunto completo e a análise de conteúdo, consulte as [diretrizes do LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) e as [regras detalhadas de reprodução](https://creator.line.me/en/guideline/animationsticker/detail/).

## O que fazer se o APNG ainda ultrapassar 1 MB

Experimente o [Compressor de APNG](/pt/tools/apng-compressor/) para reduzir o arquivo a menos de 1 MB sem alterar os pixels ou a duração.

Simplifique os efeitos, os degradês ou as grandes áreas em movimento no seu editor de animação. Experimente reduzir o número de quadros, mantendo pelo menos cinco, e ajuste a duração de cada um para respeitar o tempo de reprodução. Exporte em RGB ou RGBA com fundo transparente e verifique o arquivo de novo. Se o arquivo de origem for um GIF, use o [Conversor de GIF para APNG](/pt/tools/gif-to-apng-converter/). Se já tiver os quadros em imagens separadas, use o [Criador de APNG](/pt/tools/apng-maker/).
