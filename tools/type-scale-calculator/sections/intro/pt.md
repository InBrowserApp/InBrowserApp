## Como criar uma escala tipográfica para a web

Comece pelo tamanho do texto dos parágrafos. Experimente uma razão de 1,125 para uma diferença sutil entre rótulos e parágrafos ou de 1,25 para destacar a hierarquia dos títulos. Escolha quantos níveis deseja acima e abaixo da base. Digite um título real para comparar os tamanhos com as fontes disponíveis no navegador.

## Como calcular cada tamanho

Ao subir um nível, multiplique o tamanho pela razão. Ao descer, divida por ela. A fórmula é `size = base × ratio^step`. Com base de 16 px e razão de 1,25, os dois níveis acima medem 20 px e 25 px. O primeiro nível abaixo mede 12,8 px. Confira se os tamanhos menores ficam legíveis com o zoom previsto.

## Como usar as variáveis CSS

O tamanho da fonte do elemento raiz html pode ser diferente do tamanho base do texto. Com a raiz em 16 px, 20 px equivalem a `1.25rem`. Se a raiz passar para 20 px, os mesmos 20 px equivalem a `1rem`. Use o [Conversor de px, rem e em](../px-rem-em-converter/) para comparar valores individuais.

Cole o bloco `:root` na folha de estilos. Use `font-size: var(--step-0);` para o corpo do texto e `font-size: var(--step-2);` para um título se esse nível fizer parte da escala. Os níveis negativos têm nomes como `--step--1`. As variáveis não alteram a fonte na raiz. Para o título crescer com a largura da janela, use a [Calculadora de clamp() em CSS](../css-clamp-calculator/) para interpolar entre dois tamanhos.
