## Ocultar colunas em um arquivo CSV

Abra um arquivo UTF-8 ou cole células de uma planilha. A primeira linha deve conter nomes de coluna únicos. Verifique se o separador produz as colunas esperadas antes de escolher o que ocultar. O processamento permanece nesta aba do navegador.

- **Manter** preserva a coluna e seus valores.
- **Remover** exclui toda a coluna, incluindo o cabeçalho.
- **Mascarar** substitui cada valor não vazio por `***`. Campos vazios permanecem vazios.
- **Substituir por IDs** atribui um ID sequencial a cada valor distinto não vazio dentro da coluna. A correspondência é exata e considera maiúsculas e espaços.

## Compartilhar uma amostra sem nomes de clientes

Suponha que a primeira coluna contenha `Mina`, `Leo` e `Mina` em três pedidos. Substitua a coluna por IDs para obter `ID-1-1`, `ID-1-2` e `ID-1-1`. Remova a coluna de e-mail e mantenha os valores dos pedidos. Quem receber a tabela poderá agrupar o primeiro e o terceiro pedido sem ver o nome do cliente.

Os IDs são atribuídos separadamente em cada coluna por ordem de primeira ocorrência. Eles podem mudar quando as linhas são reordenadas. Não os use para relacionar clientes entre exportações diferentes.

## Verificar o resultado antes de compartilhar

A substituição de identificadores é uma pseudonimização. Datas ou locais incomuns, texto livre ou padrões repetidos ainda podem revelar identidades. Esta ferramenta não detecta dados pessoais automaticamente. Verifique os cabeçalhos, todas as colunas mantidas e o arquivo exportado completo. Use o [ocultador de texto](../text-redactor/) para trechos sensíveis em notas.

Copie o resultado como texto separado por tabulações para uma planilha ou baixe um arquivo CSV UTF-8. Um apóstrofo é adicionado antes de possíveis fórmulas na exportação. Linhas de origem totalmente vazias são ignoradas. Para corrigir células individuais, use o [editor CSV](../csv-editor/).
