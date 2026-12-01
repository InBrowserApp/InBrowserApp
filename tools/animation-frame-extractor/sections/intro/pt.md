## Extraia quadros de GIF, APNG ou WebP animados

Abra uma animação e use o número do quadro ou os botões de seta para conferir as imagens uma a uma. A prévia mostra o quadro completo como aparece na reprodução, incluindo as partes que vieram de quadros anteriores. Baixe o quadro selecionado em PNG com as dimensões da animação e a transparência original.

## Salve todos os quadros e suas durações

Escolha **Baixar todos os quadros em ZIP** para salvar uma sequência de arquivos PNG numerados. O ZIP inclui o arquivo `timing.csv`, com o nome de cada PNG e a duração do quadro registrada na animação, em milissegundos. Alguns visualizadores exibem quadros muito curtos por mais tempo do que o valor indicado. Por exemplo, 100 ms equivalem a um décimo de segundo. Use esses dados se precisar recriar uma animação com quadros de durações diferentes.

## Como os quadros da animação são reconstruídos?

Alguns formatos armazenam apenas a parte da imagem que muda de um quadro para o outro. A ferramenta aplica essas mudanças para reconstruir cada quadro completo. Um APNG também pode incluir uma imagem estática para visualizadores antigos. O ZIP contém os quadros da animação na ordem de reprodução. Os arquivos são processados localmente no navegador.
