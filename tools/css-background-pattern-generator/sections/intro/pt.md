## Como criar um fundo CSS repetido

Escolha um padrão e ajuste o espaçamento. Para pontos, altere o diâmetro; para uma grelha ou riscas, altere a espessura da linha. Use os seletores de cor ou cole cores hexadecimais. Copie o CSS e coloque a declaração numa regra como `.card { … }`.

Por exemplo, escolha Grelha, defina o espaçamento para 24 px e a espessura para 1 px. O resultado parece papel quadriculado, com uma linha a cada 24 píxeis CSS nas duas direções. Ao duplicar o espaçamento para 48 px, as linhas continuam igualmente finas.

## Como se repetem os padrões?

Um gradiente radial cria um ponto. Os pontos desencontrados usam duas camadas deslocadas. Dois gradientes lineares perpendiculares formam uma grelha. As riscas repetem-se ao longo do eixo do gradiente, pelo que alterar o ângulo também altera a direção das faixas. Um tabuleiro de xadrez usa um gradiente cónico com quatro quadrantes. Um quadrado de 16 px precisa de um mosaico de 32 × 32 px para repetir ambas as cores.

O navegador desenha estes padrões sem descarregar uma imagem. A propriedade abreviada `background` substitui as definições anteriores de fundo do mesmo elemento. Para uma transição contínua de cor, experimente o [gerador de gradientes CSS](../css-gradient-generator/).

## Posso colocar o padrão sobre uma fotografia?

Escolha um fundo transparente para deixar os espaços transparentes. A pré-visualização mostra o padrão sobre superfícies claras e escuras. Apenas o padrão é incluído no CSS. Para manter uma fotografia existente, coloque o padrão num elemento separado por cima dela.

Use o [seletor de cores](../color-picker/) para encontrar uma cor de marca. Para texto sobre um padrão, [verifique o contraste](../color-contrast-checker/) com ambas as cores. Uma área sólida atrás do texto pode ajudar quando uma cor é demasiado próxima da cor do texto.
