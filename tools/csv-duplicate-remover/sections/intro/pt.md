## Como remover linhas duplicadas de um CSV

Cole um intervalo de planilha ou abra um arquivo UTF-8. Confira o separador na prévia, especialmente se os dados tiverem vírgulas decimais. Altere a detecção automática se as colunas parecerem incorretas. Desative **A primeira linha é um cabeçalho** se o primeiro registro contiver dados. Linhas vazias são ignoradas, mas quebras de linha entre aspas pertencem ao campo.

**Linha inteira** compara todos os campos. Para encontrar pedidos ou contatos repetidos, escolha **Colunas selecionadas** e selecione um ID de pedido ou endereço de e-mail. Selecione várias colunas para formar uma chave combinada, como ID de pedido e código do item. Se algum campo selecionado estiver vazio, essa linha é mantida separadamente para evitar a união de registros sem relação.

## Qual registro devo manter?

Suponha que as linhas sejam `A7,Chá,2`, `B8,Café,1` e `A7,Chá,5`. As três são distintas como linhas inteiras. Comparando a primeira coluna e mantendo a última ocorrência, restam `B8,Café,1` e depois `A7,Chá,5`. A visualização de removidas contém `A7,Chá,2`. Última significa a última na entrada, então confira a ordem antes de usá-la em atualizações.

A comparação é exata. Maiúsculas, espaços e zeros à esquerda importam. Valores como `007` e `7` permanecem distintos. Use o [editor de CSV](/pt/tools/csv-editor/) para corrigir entradas inconsistentes antes de comparar.

## Revise e exporte

Alterne entre linhas mantidas e removidas para visualizar as dez primeiras de cada grupo. Copiar ou baixar exporta todas as linhas do grupo ativo na ordem original, com o mesmo separador e o cabeçalho opcional. As aspas podem mudar. Textos semelhantes a fórmulas são preservados, então importe arquivos desconhecidos como texto na planilha.

O processamento permanece neste navegador. O limite é de 256 KiB de texto UTF-8, 100 colunas e 50.000 células, incluindo o cabeçalho. Para limpar várias exportações juntas, [una os arquivos CSV](/pt/tools/merge-csv-files/) primeiro.
