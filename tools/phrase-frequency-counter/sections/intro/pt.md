## Como encontrar frases repetidas

Cole um rascunho ou respostas de pesquisa. Comece com duas palavras por frase para encontrar pares recorrentes como **entrega rápida**. Selecione uma para listar a frequência de palavras ou de três a cinco para expressões maiores. Use o filtro para localizar frases que contenham uma palavra ou parte dela. Baixe as linhas correspondentes como CSV UTF-8. O limite é de 50.000 unidades de código UTF-16; alguns caracteres, como emojis, contam como duas.

## Como contagens e porcentagens são calculadas?

Uma sequência de palavras consecutivas é chamada de **n-grama**. Um par é um bigrama e um grupo de três é um trigrama. A janela de contagem avança uma palavra por vez, então as ocorrências podem se sobrepor.

Por exemplo, **vermelho azul vermelho azul** contém três pares. **vermelho azul** aparece duas vezes e **azul vermelho** uma. Suas porcentagens são **66,67%** e **33,33%**. O denominador é o número total de ocorrências no tamanho selecionado, mesmo após a filtragem. Empates seguem a ordem da primeira ocorrência.

## O que conta como palavra?

O navegador identifica palavras usando o idioma da página. Números também contam. Uma quebra de linha ou pontuação separada encerra uma sequência, então duas respostas em linhas diferentes nunca formam uma frase juntas. O navegador pode manter pontuação interna, como apóstrofo, dentro de uma palavra.

Maiúsculas e minúsculas são agrupadas, a menos que a diferenciação seja ativada. Terminações diferentes permanecem separadas. Para tempo de leitura e contagem geral, use [Estatísticas de texto](/pt/tools/text-statistics/). Para visualizar palavras individuais, experimente o [gerador de nuvem de palavras](/pt/tools/word-cloud-generator/).
