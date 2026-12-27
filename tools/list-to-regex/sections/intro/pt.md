## Transformar uma coluna de texto em regex

Cole um valor por linha de uma planilha, lista de palavras-chave ou relatório. O gerador trata cada entrada como texto literal. Ele ignora linhas vazias, remove duplicatas exatas e mantém diferenças entre maiúsculas e minúsculas. Desative a remoção de espaços se os espaços no início ou no fim forem importantes. A lista permanece no navegador.

Use a ferramenta para filtrar um relatório por várias páginas de destino, encontrar um conjunto de IDs de produtos ou agrupar variações de escrita de uma marca. Para uma única linha separada por vírgulas, use primeiro o [conversor de listas](../comma-separated-list-converter/) para colocar cada entrada em uma linha.

## Como o padrão funciona

Experimente o exemplo com `v1.2`, `C++` e `A|B`. A correspondência de valores inteiros produz `^(?:v1\.2|C\+\+|A\|B)$`. As barras verticais sem escape separam as alternativas. As barras invertidas tornam literais o ponto, os sinais de mais e a barra em `A|B`. O grupo sem captura mantém as duas âncoras aplicadas a todas as alternativas.

- **Valor inteiro** usa `^` e `$`. Corresponde a `v1.2`, mas não a `v1x2` ou `v1.20`.
- **Contém** omite as duas âncoras para que uma busca encontre `C++` em `Learn C++ today`.
- **Começa com** mantém apenas `^`. Use para prefixos de caminho como `/shop/`.
- **Termina com** mantém apenas `$`. Use para extensões como `.pdf`.

As entradas mais longas vêm primeiro para que uma busca por `cat` e `catalog` possa encontrar todo o `catalog`. O comprimento do padrão conta unidades de código UTF-16, incluindo escapes e âncoras.

## Onde colar o resultado

Copie o padrão em um campo de regex ou no [testador de regex](../regex-tester-replacer/). O resultado não inclui barras delimitadoras nem flags. Para buscar substrings, escolha uma operação de busca no destino. Uma ferramenta que sempre compara o campo inteiro ainda exige uma correspondência completa. A diferenciação entre maiúsculas e minúsculas e o comportamento em várias linhas dependem do destino.

Se inserir o padrão em uma string entre aspas no código-fonte, siga as regras de escape da linguagem. Por exemplo, um ponto literal é `\.` em um campo de regex e `"\\."` em uma string JSON. Alguns serviços limitam o comprimento do padrão; teste um lote menor se uma lista longa for rejeitada.
