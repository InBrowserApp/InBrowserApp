## Abra e reveja uma partida de Go em um arquivo SGF

Abra um arquivo `.sgf` ou cole uma partida de Go e selecione **Carregar SGF**. Use os botões de navegação para percorrer a partida. Quando uma posição tiver mais de uma continuação, selecione a variante que deseja acompanhar. O editor preserva as pedras colocadas para definir posições, as pedras de handicap, os passes e os comentários do arquivo.

## Registre lances, variantes e comentários

Escolha um tabuleiro de 9×9, 13×13 ou 19×19 para uma nova partida. Selecione uma interseção para colocar uma pedra da cor que tem a vez ou escolha **Passar** para ceder a vez. Você pode voltar a uma posição anterior e jogar um lance diferente para criar uma variante. Use **Comentário sobre a posição** para explicar um lance ou adicionar uma nota para uma aula. Selecione **Baixar SGF** para guardar toda a árvore de variantes ou copie o SGF para um visualizador de partidas de Go ou uma ferramenta de análise.

## O que é o Smart Game Format?

SGF é um formato de texto para registrar partidas de jogos de tabuleiro. Uma partida de Go reúne em uma árvore os lances, as posições montadas, os comentários e as variantes. No exemplo em um tabuleiro de 9×9, as pretas jogam no centro e as brancas têm duas continuações possíveis.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

O editor processa os arquivos no seu navegador. Ele aceita uma partida de Go por vez em um tabuleiro quadrado de até 25×25.
