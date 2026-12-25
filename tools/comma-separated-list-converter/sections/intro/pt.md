## Como converter uma coluna em uma lista separada por vírgulas

Cole uma coluna de códigos de produtos do Excel ou do Planilhas Google. Selecione **Um item por linha** na entrada e **Vírgula (,)** na saída. Assim, as três linhas `0012`, `0085` e `0012` passam a formar a lista `0012,0085,0012`. O conversor preserva a ordem, os zeros à esquerda e os itens repetidos.

Use **Inverter separadores** para mudar o sentido da conversão sem substituir o texto original. Para colar os itens em células diferentes de uma mesma linha da planilha, escolha **Tabulação** como separador de saída. Para trocar as linhas pelas colunas de uma tabela inteira, use a ferramenta [Transpor linhas e colunas de um CSV](/pt/tools/csv-transposer/).

## Como dividir uma lista com vírgulas nos nomes?

Selecione **Vírgula (,)** na entrada e **Um item por linha** na saída. A lista `"Lee, Sam",Robin` gera duas linhas. A primeira contém `Lee, Sam` e a segunda contém `Robin`. Coloque as aspas de abertura no início do campo. Para incluir aspas duplas em um valor já entre aspas, digite cada uma duas vezes, como em `"Size ""M"""`.

Com **Um item por linha** na entrada, o conversor lê cada linha como texto literal. Com os demais separadores, ele reconhece os campos entre aspas e reúne os itens na ordem das linhas. Se um item entre aspas ocupar várias linhas, escolha um separador de saída como a vírgula ou a tabulação para mantê-lo em um único campo.

## Como manter ou remover itens vazios

Por padrão, o conversor remove os espaços no início e no fim de cada item e ignora os itens vazios. Para manter o item vazio em `A,,C`, desative **Ignorar itens vazios**. Para preservar a indentação, desative também **Remover espaços no início e no fim de cada item**. Use o [Ordenador de linhas de texto](/pt/tools/text-line-sorter/) para ordenar as linhas ou remover duplicatas.

Ao colar texto de uma fonte não confiável em uma planilha, formate as células como texto simples antes de colar. Alguns aplicativos de planilha interpretam valores que começam com `=` como fórmulas.
