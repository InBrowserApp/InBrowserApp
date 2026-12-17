## Crie um botão para sua página

Escolha um estilo inicial e altere o texto e as cores do botão. O seletor de cores e os campos hexadecimais de seis dígitos controlam as mesmas cores. Ajuste o espaçamento interno para adicionar espaço dentro da borda. Por exemplo, 12 px de espaçamento vertical e 24 px de espaçamento horizontal dão ao texto o dobro de espaço nas laterais em relação à parte superior e inferior.

Passe o cursor sobre a prévia ou mude para o estado ao passar o cursor em uma tela sensível ao toque. Pressione Tab para dar foco ao botão e ver seu indicador de foco. A prévia não tem nenhuma ação associada.

## Verifique as duas cores de fundo

As duas taxas comparam o texto com os fundos padrão e ao passar o cursor. Cada resultado usa o limite WCAG AA para texto normal, de pelo menos 4,5 para 1, mesmo que você aumente o tamanho da fonte. Branco sobre #2563eb é aprovado, mas branco sobre #93c5fd é reprovado.

Essas verificações abrangem apenas o texto do botão. Verifique também a borda do botão e o indicador de foco em relação ao fundo da sua página. Use o [verificador de contraste de cores](/pt/tools/color-contrast-checker/) para comparar outros pares de cores.

## Use o HTML e o CSS

Cole o HTML onde deseja o botão e adicione o CSS à sua folha de estilos. Mantenha o mesmo nome de classe nos dois. O botão herda a família de fontes da página, então as quebras de linha podem mudar.

O HTML usa `type="button"` para evitar o envio de um formulário. Conecte-o à sua ação ou use `type="submit"` para enviar um formulário. Para navegação, use um link com um `href` e a mesma classe. Mantenha a regra `:focus-visible` para que usuários de teclado possam ver onde estão.
