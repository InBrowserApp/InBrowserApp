## Criar um painel de vidro fosco com CSS

Escolha uma tonalidade clara ou escura e ajuste o desfoque e a opacidade sobre a imagem de exemplo ou uma foto do seu dispositivo. Para um cartão sobre uma foto com muitos detalhes, experimente 16 px de desfoque e 60% de opacidade da tonalidade. Aumentar a opacidade esconde mais do fundo. Em 100%, o painel fica sólido e alterar o desfoque não produz efeito visível.

Copie o CSS para sua folha de estilos e adicione `class="glass-panel"` a um cartão ou barra de navegação. Defina o espaçamento interno e o layout nos seus próprios estilos. Coloque uma foto ou um [gradiente CSS](/pt/tools/css-gradient-generator/) atrás do painel. A imagem de prévia permanece no navegador e não faz parte do CSS copiado.

## Por que o texto fica nítido e o fundo desfocado?

A propriedade `backdrop-filter` altera os pixels atrás do painel. Um fundo translúcido permite que eles apareçam, enquanto o texto e os ícones do painel continuam nítidos. Aplicar `opacity` ao elemento inteiro também deixaria seu conteúdo mais transparente. Para desfocar a própria imagem, use o [gerador de filtros CSS](/pt/tools/css-filter-generator/).

Uma cor uniforme não tem detalhes para desfocar. Se o efeito não aparecer, verifique se o painel está sobre o fundo e se um elemento pai com opacidade ou filtro próprios não está limitando a área de fundo. O desfoque é um efeito visual e não oculta conteúdo sensível com segurança.

## Verificar o fundo alternativo e o contraste do texto

A regra começa com um fundo sólido. Navegadores que aceitam filtros de fundo aplicam o efeito de vidro, a menos que uma preferência compatível de transparência reduzida solicite um painel sólido. Ative a prévia sólida para comparar as duas versões sem alterar o código.

Confira a legibilidade sobre as áreas mais claras e mais escuras, principalmente se o painel se mover durante a rolagem. Para texto normal, busque uma taxa de contraste de pelo menos 4,5 para 1. Capture a cor do fundo renderizado atrás do texto e confira-a no [verificador de contraste de cores](/pt/tools/color-contrast-checker/).
