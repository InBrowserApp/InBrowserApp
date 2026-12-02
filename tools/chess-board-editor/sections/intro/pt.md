## Monte uma posição de xadrez e copie sua FEN

Abra **Montar posição** para colocar peças, alterar a posição atual ou começar com um tabuleiro vazio. Selecione de quem é a vez e defina os direitos de roque quando o rei e a torre estiverem em suas casas de origem. Copie a FEN para um exercício, uma aula ou um tabuleiro de análise. Para importar uma posição de outra ferramenta, cole a FEN e selecione **Carregar FEN**.

A FEN (notação de Forsyth–Edwards) descreve uma única posição. Seus seis campos registram a disposição das peças, de quem é a vez, os direitos de roque, a casa de destino da captura en passant, o contador de meios-lances e o número do lance completo. O exemplo mostra a posição depois de `1. e4` das brancas na posição inicial.

```text
rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1
```

## Reveja, registre e edite uma partida em PGN

Em **Partida**, cole um PGN ou abra um arquivo `.pgn`. Selecione um lance da lista ou use os botões de navegação para rever a linha principal. Você pode editar as tags, os comentários e os lances no texto PGN e carregá-lo novamente para conferir as alterações. A exportação preserva o texto de origem, incluindo comentários e variantes.

Para registrar uma partida, selecione uma peça e uma das casas de destino destacadas. Você pode acrescentar lances no fim da linha principal. Para registrar uma partida a partir de uma FEN personalizada, carregue-a em **Montar posição** e selecione **Jogar a partir desta posição**. Copie a partida ou selecione **Baixar PGN** para salvá-la como arquivo `.pgn`.

## Quando devo usar FEN ou PGN?

Use FEN para compartilhar uma única posição no tabuleiro. Use PGN (Portable Game Notation) para compartilhar a sequência de lances e detalhes opcionais, como os nomes dos jogadores e comentários. O editor trabalha com uma partida de xadrez padrão por vez e processa posições e arquivos no seu navegador.
