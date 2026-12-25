## Como mudar o delimitador de um CSV sem dividir as células

Cole uma tabela ou abra um arquivo CSV, TSV ou de texto. Confira o delimitador de entrada e o número de colunas. Se o arquivo usar vírgulas decimais ou vários sinais de pontuação, selecione manualmente o delimitador de entrada. A detecção automática pode falhar, principalmente quando há apenas uma linha ou coluna. Para arquivos TSV, o conversor usa a tabulação, a menos que o arquivo indique outro separador ou você escolha um diferente.

Escolha o delimitador de saída que o programa de destino exige. No modo automático, o conversor transforma CSV separado por vírgulas em TSV. Se a entrada usar tabulação, ponto e vírgula ou barra vertical como delimitador, a saída usará vírgulas. Copie o texto convertido ou baixe o arquivo. O processamento dos dados ocorre no seu navegador.

## Como trocar ponto e vírgula por vírgula em uma exportação do Excel

Algumas configurações regionais usam a vírgula como separador decimal e o ponto e vírgula para separar colunas. Por exemplo, a linha `001;"Lee, Sam";12,50` passa a ser `001,"Lee, Sam","12,50"` em um CSV separado por vírgulas. O nome e o preço permanecem cada um em sua própria célula. A substituição manual de todas as ocorrências de vírgula ou ponto e vírgula pode alterar os valores.

O conversor preserva a primeira linha, os campos vazios, as linhas em branco e as quebras de linha dentro de células entre aspas. Se o conteúdo de um campo entre aspas incluir uma aspa dupla, o conversor a escreve duas vezes. Ele também pode colocar entre aspas células que contenham outros separadores comuns ou espaços no início ou no fim. Números, datas e fórmulas permanecem como texto durante a conversão.

## O que conferir antes de importar

Os arquivos baixados usam UTF-8. Uma instrução do Excel como `sep=;` no início do arquivo define o delimitador de entrada e fica de fora do resultado. Para os arquivos de entrada, use UTF-8 ou UTF-16 com marca de ordem de bytes (BOM). A saída separada por tabulações segue as regras de uso de aspas do CSV. Confira se o programa de destino aceita campos entre aspas.

Ao abrir arquivos de texto, os aplicativos de planilha podem remover zeros à esquerda ou calcular fórmulas. Importe identificadores como texto e revise os valores de fontes não confiáveis antes de abrir os dados em uma planilha. Use o [Editor de CSV](/pt/tools/csv-editor/) para alterar células individuais, o [Conversor de CSV / TSV para XLSX](/pt/tools/csv-to-xlsx-converter/) para criar uma pasta de trabalho do Excel ou o [Conversor de listas separadas por vírgulas](/pt/tools/comma-separated-list-converter/) para converter uma única lista.
