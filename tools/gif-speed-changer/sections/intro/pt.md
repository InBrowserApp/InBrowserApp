## Como acelerar ou desacelerar um GIF

Abra um GIF animado ou experimente a bola quicando. Escolha uma velocidade ou mova o controle. Selecione **Reproduzir** para ver o resultado. Alterar a velocidade interrompe a prévia para que você recomece no primeiro quadro. Em 1× você pode conferir o original. Baixe o novo GIF quando o tempo estiver adequado.

Use 0,5× para dar mais tempo de ler uma gravação de tela. Uma animação de três segundos levará cerca de seis segundos. Em 2×, levará cerca de 1,5 segundo. Os tempos exibidos cobrem uma passagem, independentemente de quantas vezes o GIF se repita.

## Por que a duração pode diferir da prevista?

O GIF armazena atrasos em intervalos de 10 ms. A ferramenta divide o atraso de cada quadro pela velocidade, aplica os limites e arredonda o total acumulado para os 10 ms mais próximos. Isso distribui o arredondamento entre os quadros. Em 2×, dois quadros consecutivos de 50 ms no início passam a 30 ms e 20 ms, preservando o total de 50 ms.

Muitos navegadores exibem por cerca de 100 ms quadros com atraso ausente ou inferior a 20 ms. Esta ferramenta usa essa estimativa nesses quadros. Os atrasos ajustados ficam entre 20 ms e 655,35 segundos. Um GIF que já esteja em 20 ms por quadro não pode ser acelerado aqui. A reprodução real pode variar conforme o visualizador.

## O que permanece no arquivo?

A ferramenta altera o tempo sem recodificar as imagens. A ordem dos quadros, dimensões, cores, transparência, configurações de repetição e metadados incorporados permanecem intactos. O tamanho do arquivo geralmente muda pouco. Para reduzi-lo, use o [compressor de GIF](/pt/tools/gif-compressor/) ou [redimensione o GIF](/pt/tools/gif-resizer/).

O processamento ocorre neste navegador. Escolha um GIF animado de até 25 MB e 500 quadros. Cada lado pode ter até 4096 pixels. Largura vezes altura vezes número de quadros não pode ultrapassar 100 milhões de pixels.
