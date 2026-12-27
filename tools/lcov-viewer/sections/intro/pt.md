## Como ler um relatório lcov.info

Abra o arquivo de texto LCOV de um teste local ou artefato de CI. Por exemplo, um projeto JavaScript com Istanbul pode gravá-lo em `coverage/lcov.info`. O visualizador o lê no navegador sem buscar arquivos de código-fonte. Pesquise um caminho ou mostre apenas arquivos com linhas não cobertas. Copie os números para um comentário de revisão e abra a revisão correspondente no editor.

## O que conta como linha coberta?

Um registro `SF:` inicia um arquivo de código-fonte. Em `DA:5,0`, o primeiro número é a linha e o segundo é a contagem de execuções. A linha 5 nunca foi executada. Uma contagem positiva cobre a linha uma vez, mesmo que o teste a execute milhares de vezes. Um intervalo como `5-6, 9` significa que as linhas 5, 6 e 9 não foram cobertas.

O exemplo cobre 3 de 6 linhas, 3 de 4 e 2 de 2 em três arquivos. A cobertura geral é 8 ÷ 12 ≈ 66,67%. Cada linha informada tem o mesmo peso. A média das três porcentagens daria 75% e superestimaria a cobertura.

## Por que o resultado pode diferir da CI?

Somente linhas em registros `DA:` contam. Arquivos sem eles são omitidos. Entradas repetidas para o mesmo caminho e linha contam uma vez; uma execução em qualquer teste considera a linha coberta. Caminhos escritos de formas diferentes permanecem separados. Use uma única revisão do código. Uma divergência de versão ou soma de verificação interrompe o cálculo.

Esta visualização exclui cobertura de funções e ramificações. Executar uma linha não prova que todas as condições foram testadas ou que os testes passaram. Para examinar falhas e testes ignorados, abra os resultados no [visualizador JUnit XML](/pt/tools/junit-xml-viewer/).
