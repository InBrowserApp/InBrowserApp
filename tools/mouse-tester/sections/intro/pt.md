## Como testar os botões e cliques duplos do mouse

Mova o ponteiro para a área de teste. Pressione e solte os botões esquerdo, direito e central; depois, experimente os botões laterais Voltar e Avançar, se o mouse tiver esses botões. Cada botão acende enquanto estiver pressionado e registra um acionamento ao ser pressionado. Clique duas vezes com o botão principal para verificar se o navegador reconhece os dois acionamentos como um clique duplo.

## Como testar a roda de rolagem

Role para cima e para baixo na área de teste. Use uma roda inclinável ou um gesto com dois dedos no touchpad para testar a rolagem horizontal. A última rolagem mostra os dois eixos e a unidade informada pelo navegador, que pode ser pixels, linhas ou páginas, dependendo do dispositivo e das configurações.

## Como verificar o arraste e o movimento do ponteiro

Mova o ponteiro em círculo ou desenhe uma linha devagar para examinar seu rastro recente. Mantenha um botão do mouse pressionado, mova o ponteiro e solte o botão para testar o arraste. A distância mostra, em pixels CSS, quanto o ponteiro se afastou do ponto inicial durante o arraste. Use **Redefinir** para limpar o rastro e os contadores e fazer uma nova comparação.

## Estimar a taxa de polling do mouse

Selecione **Medir a taxa** e mova o mouse sem parar na área de teste por cerca de três segundos. O resultado mostra a taxa observada em hertz (Hz), ou atualizações por segundo. Pausas prolongadas entre movimentos ficam fora da medição. **Redefinir** limpa a taxa e as outras medições.

O teste usa as atualizações brutas do ponteiro quando disponíveis. Caso contrário, usa os eventos de movimento do ponteiro. Quando o navegador fornece as amostras de um evento agrupado, o teste conta cada uma separadamente. A medição reflete as atualizações que chegam a esta página. O agrupamento de eventos pelo navegador, o agendamento de tarefas do sistema operacional e a taxa de atualização da tela podem afetar o resultado.

## Por que um botão não é reconhecido?

O software do mouse, as configurações de acessibilidade, o sistema operacional ou o navegador podem alterar a função ou reservar alguns botões. O reconhecimento de um clique duplo depende do intervalo entre cliques configurado no sistema. O teste mostra os eventos que chegam a esta página; por isso, se um controle se comportar de forma inesperada, compare também os resultados com outro mouse ou navegador. Você pode verificar outros dispositivos com o [Testador de teclado](../keyboard-tester/) e o [Testador de gamepad](../gamepad-tester/).
