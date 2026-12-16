## Arredonde os cantos de um cartão ou botão

Comece com uma predefinição e mova um controle deslizante ou selecione-o e use as setas. Desvincule os cantos para editá-los individualmente. A prévia usa o mesmo valor de `border-radius` que você copia. Cole a declaração em uma regra CSS do elemento. Uma borda visível é opcional.

Use `24px` para um raio fixo. Para um botão em forma de pílula, use um raio em pixels de pelo menos metade da altura do botão. Se ele for mais largo que alto, o navegador reduz raios grandes demais até formar semicírculos nas extremidades. Já `50%` cria uma elipse em um retângulo e um círculo em um quadrado.

## Como ler a forma abreviada de border-radius

Os quatro valores seguem em sentido horário a partir do canto superior esquerdo, independentemente da direção do texto. O gerador abrevia valores repetidos quando possível.

- `border-radius: 24px;` arredonda os quatro cantos igualmente.
- `border-radius: 40px 0;` arredonda os cantos superior esquerdo e inferior direito e deixa os outros dois retos.
- `border-radius: 8px 16px 24px;` usa 16 pixels tanto para o canto superior direito quanto para o inferior esquerdo.

## Quando usar uma barra

Separe os raios horizontal e vertical para desenhar cantos elípticos. Em `border-radius: 30% / 15%;`, cada curva ocupa 30% da largura da caixa e 15% da altura. Cada lado da barra segue a mesma ordem dos cantos. Trocar a unidade mantém os números e muda seu significado.

Se duas curvas se sobrepuserem em uma borda, o navegador reduz todos os raios pelo mesmo fator. Confira a forma nas dimensões reais do elemento, especialmente ao usar porcentagens. Para estilizar o mesmo cartão, experimente o [gerador de sombra CSS](/pt/tools/css-box-shadow-generator/) ou o [gerador de gradiente CSS](/pt/tools/css-gradient-generator/).
