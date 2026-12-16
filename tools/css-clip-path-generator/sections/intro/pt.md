## Como criar um caminho de recorte CSS

Escolha uma forma inicial e arraste seus pontos numerados. Selecione um ponto para ajustar as coordenadas X e Y pelos controles deslizantes ou selecione-o e pressione uma seta para movê-lo um ponto percentual. Escolha a mesma forma novamente para redefini-la.

**Adicionar ponto** insere um ponto no meio do caminho até o próximo, inclusive na borda de fechamento entre o último e o primeiro. Mova-o para criar um entalhe ou novo canto. **Remover ponto** exclui o ponto selecionado até restarem três. Use o seletor de pontos para alcançar pontos sobrepostos.

## Como funcionam as coordenadas do polígono

Copie a declaração para uma regra CSS de uma imagem, banner ou outro elemento. Por exemplo, este triângulo tem uma ponta no centro da borda superior e uma base ao longo da borda inferior:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Cada par informa a distância horizontal a partir da esquerda e a vertical a partir do topo. O navegador conecta os pontos em ordem e fecha o polígono. Se as bordas se cruzarem, mova os pontos de volta à ordem do contorno. As porcentagens acompanham a largura e a altura do elemento, então uma prévia quadrada se estica em um banner largo.

O recorte oculta a área fora do polígono, incluindo qualquer texto ali. A caixa retangular original ainda ocupa espaço no layout. Para cantos arredondados, experimente o [gerador CSS de bordas arredondadas](/pt/tools/css-border-radius-generator/). Para preencher a forma com uma mistura de cores, use o [gerador de gradiente CSS](/pt/tools/css-gradient-generator/).
