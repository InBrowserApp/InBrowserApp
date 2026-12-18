## Como inverter texto

Cole o texto e escolha o que inverter. O resultado é atualizado enquanto você digita. Use **Copiar resultado** para colá-lo em um documento ou planilha. O texto permanece no navegador.

- **Todo o texto** é lido do último caractere ao primeiro, incluindo quebras de linha. Por exemplo, `Hello!` vira `!olleH`.
- **Caracteres de cada linha** escreve cada linha ao contrário sem movê-la. Use para uma coluna de textos curtos.
- **Ordem das palavras em cada linha** transforma `one two three` em `three two one`. Palavras são grupos de caracteres sem espaços. A pontuação acompanha a palavra, enquanto os espaços, incluindo tabulações e espaços repetidos, mantêm sua ordem.
- **Ordem das linhas** coloca a última linha primeiro. Por exemplo, inverta um registro para ler primeiro a entrada mais antiga. Linhas vazias e duplicadas são mantidas. Nesse modo, uma quebra de linha final permanece no fim.

## O que acontece com emojis e texto da direita para a esquerda?

A inversão de caracteres usa os limites de grafemas Unicode do navegador. Uma letra e seu acento combinado, ou um emoji com tom de pele, geralmente se movem como uma unidade. Os campos de texto normalizam as quebras de linha para LF.

A inversão altera a ordem armazenada dos caracteres. O navegador continua aplicando as direções normais de leitura a textos que misturam árabe, hebraico, alfabeto latino e números.

Para colocar uma lista em ordem alfabética, use o [ordenador de linhas de texto](/pt/tools/text-line-sorter/). Para colocar itens em ordem aleatória, experimente o [randomizador de listas](/pt/tools/list-randomizer/).
