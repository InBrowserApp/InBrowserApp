## Como criar uma animação CSS com dois quadros-chave

Escolha um modelo e edite o início e o fim separadamente. Para fazer um cartão aparecer aos poucos enquanto sobe, comece com um deslocamento vertical de 40 px e opacidade de 0%. Termine com 0 px e 100% de opacidade. Deslocamentos positivos movem o elemento para a direita ou para baixo. Uma escala de 100% mantém o tamanho original.

Defina a duração e a função de temporização e reproduza a prévia. Pause para examinar o movimento ou reinicie para ver a animação desde o início. Ao editar um valor, a reprodução para e o quadro-chave selecionado fica visível. Use “Restaurar modelo” para recuperar os valores do modelo escolhido.

## Como aplicar a animação a um elemento

Copie o CSS para a folha de estilos e adicione a classe `animated` a um elemento, por exemplo, `<div class="animated">Hello</div>`. A regra `@keyframes` define os dois estados. A propriedade abreviada `animation` aplica esses estados à classe. Para usar várias animações geradas na mesma página, dê um nome exclusivo a cada classe e a cada regra de quadros-chave e atualize a referência na propriedade abreviada.

Enquanto estiver em vigor, a animação substitui a transformação e a opacidade existentes. Se o layout já usa uma transformação para posicionar o elemento, coloque-o em um contêiner e anime o contêiner. O exemplo pressupõe uma direção de escrita da esquerda para a direita. Em um contexto de escrita da direita para a esquerda, a rotação em CSS pode ocorrer no sentido oposto.

## Ritmo, repetição e movimento reduzido

Use `ease-out` para uma entrada ou `linear` para um giro com velocidade constante. Uma única reprodução mantém o último quadro-chave. Em loop, a animação volta imediatamente ao início após cada execução. No modo de ida e volta, o movimento muda de sentido a cada execução. Assim, uma ida e uma volta levam o dobro do tempo escolhido.

A prévia só começa quando você solicita. A classe copiada só inicia a animação automaticamente quando a condição `prefers-reduced-motion: no-preference` é atendida. Garanta que o elemento continue utilizável sem animação e ofereça uma forma de pausar movimentos contínuos na página.

Experimente o [gerador de transformações CSS](/pt/tools/css-transform-generator/) para testar diferentes origens de transformação ou o [gerador de curvas de Bézier cúbicas CSS](/pt/tools/css-cubic-bezier-generator/) para criar uma função de temporização personalizada para sua folha de estilos.
