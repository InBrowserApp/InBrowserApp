## Como criar uma curva de aceleração CSS

Escolha uma predefinição ou arraste os dois pontos de controle. Você também pode digitar as coordenadas diretamente. Selecione **Reproduzir** para comparar sua curva com o movimento linear na mesma duração. Copie o valor para uma transição CSS ou use-o como valor de `animation-timing-function`.

Por exemplo, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` faz uma mudança em `transform` começar devagar, acelerar e depois desacelerar. Essa curva equivale a `ease-in-out`. Altere `300ms` para ajustar a duração sem mudar a curva.

## Como ler o gráfico

O eixo horizontal mostra o tempo decorrido como fração da duração. O eixo vertical mostra o progresso do valor inicial ao final. Um trecho mais íngreme significa uma mudança mais rápida. O gráfico descreve o tempo, não a trajetória do objeto na tela.

Os pontos extremos permanecem em `(0, 0)` e `(1, 1)`. Os quatro números em `cubic-bezier(x1, y1, x2, y2)` descrevem os dois pontos de controle intermediários. O CSS exige que as duas coordenadas X estejam entre 0 e 1. Y pode estar fora desse intervalo. Experimente `cubic-bezier(0.34, 1.56, 0.64, 1)` para ver um objeto ultrapassar o destino e voltar. Propriedades com intervalos limitados, como opacidade, podem ocultar esse efeito.

## Qual predefinição devo usar?

Experimente `ease-out` para um elemento que entra rapidamente na tela e desacelera até parar. Use `ease-in` para uma saída que acelera. Escolha `linear` para uma velocidade constante. Ao animar uma interface, respeite a configuração `prefers-reduced-motion` do usuário. Para um efeito ao passar o cursor sobre um cartão, use o [gerador de sombra CSS](/pt/tools/css-box-shadow-generator/) para criar os dois estados da sombra.
