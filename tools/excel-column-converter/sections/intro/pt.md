## Converter letras e números de colunas do Excel

Digite uma letra de coluna como `AA`, um número como `27` ou uma referência de célula como `$AA$12`. Os três identificam a mesma coluna. Cole várias entradas para convertê-las em ordem. Copie o resultado desejado para colar um valor por linha em uma planilha.

Por exemplo, `Z AA 52 $BC$7` gera as letras **Z, AA, AZ, BC** e os números de coluna **26, 27, 52, 55**. O conversor mantém as duplicatas e ignora a linha ao calcular a coluna. Use referências individuais sem nomes de planilhas ou intervalos.

## Por que AA vem depois de Z?

O Excel atribui às letras de A a Z os valores de 1 a 26. Cada posição à esquerda vale 26 vezes mais. Por exemplo, `BC = 2 × 26 + 3 = 55`. Para converter um número em letras, subtraia um antes de calcular o resto módulo 26. Assim, o resto zero representa A.

As planilhas modernas do Excel vão de **A a XFD** (1 a 16384) e têm até 1048576 linhas. No Excel, `=COL(BC7)` retorna 55.

## Números de coluna e índices baseados em zero

O Excel conta a primeira coluna como 1. Muitas linguagens de programação contam o primeiro elemento de um array como 0, então BC corresponde ao índice 54 em uma linha que começa em A. Para uma seleção que começa mais adiante, subtraia o número da primeira coluna dessa seleção.

Use o [visualizador de Excel](/tools/xlsx-viewer/) para verificar uma pasta de trabalho ou o [editor de CSV](/tools/csv-editor/) para examinar a ordem dos campos em um arquivo de dados.
