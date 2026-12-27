## Criar um indicador de carregamento para uma página web

Escolha um anel giratório, pontos pulsantes ou barras em movimento. Defina a largura em pixels e a duração de um ciclo em milissegundos. Uma duração menor acelera a animação. Experimente **24 px e 900 ms** para um indicador compacto ao lado de “Salvando alterações…”.

Use o fundo escuro para verificar a cor em outra superfície. O fundo da prévia e o controle de pausa ficam no gerador. Apenas a cor do indicador entra no CSS. O texto herda a cor da página, então [verifique seu contraste](/pt/tools/color-contrast-checker/) com o fundo real.

## Onde colocar o HTML e o CSS

Cole o CSS na folha de estilos e insira o HTML onde o status deve aparecer. A animação usa quadros-chave CSS e não precisa de biblioteca JavaScript nem arquivo de imagem. Seu aplicativo controla quando o status aparece e quando é removido ou substituído por um resultado.

O anel gira uma vez por ciclo. Os pontos e as barras usam três elementos com atrasos escalonados. Para usar designs diferentes na mesma página, dê nomes distintos a cada conjunto de classes e quadros-chave e atualize suas referências. Use o [gerador de animações CSS](/pt/tools/css-animation-generator/) para criar uma transição entre dois estados.

## Manter a mensagem útil sem movimento

O HTML gerado usa `role="status"` para uma região dinâmica de anúncio não urgente e `aria-hidden="true"` para a forma decorativa. Para anúncios confiáveis, coloque primeiro uma região de status vazia na página e atualize seu conteúdo quando a operação começar. Evite repetir a mensagem a cada ciclo da animação.

A animação só é executada quando `prefers-reduced-motion: no-preference` corresponde. Com movimento reduzido, a forma fica parada e a mensagem continua visível. Use um indicador quando o trabalho restante for desconhecido. Se souber a porcentagem concluída, um elemento `<progress>` com rótulo pode fornecer uma informação mais útil.
