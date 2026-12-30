## Combine canais do Slack em uma planilha

Abra um ZIP de exportação de workspace do Slack para combinar arquivos JSON diários como `general/2024-01-01.json`. A pasta identifica a conversa. Uma pasta de mensagens diretas pode mostrar um ID. Apenas conversas incluídas na exportação estão disponíveis.

Você também pode selecionar arquivos JSON diários juntos. Inclua `users.json` ou `org_users.json` do mesmo workspace para buscar nomes dos remetentes. Sem a pasta, a coluna de canal usa o ID do canal da mensagem, se presente; caso contrário fica vazia. Sem perfil correspondente, confira o ID do remetente.

## Encontre respostas em uma thread

Cada linha representa uma mensagem. Filtre por canal e compare o `thread_ts` de uma resposta com o `ts` da mensagem principal. Por exemplo, uma resposta com `thread_ts` de `1704067200.000100` pertence à mensagem com esse timestamp no mesmo canal. Importe as duas colunas como texto no Excel para preservar todos os dígitos. A coluna de horário legível usa UTC.

O CSV mantém o texto exportado, incluindo códigos de menção do Slack, e nomes de arquivos quando presentes. Publicações de bots e compartilhamentos de arquivos são incluídos. Eventos administrativos, registros de edição e exclusão, subtipos não compatíveis e entradas malformadas são contados como omitidos. Layouts avançados e reações não são reconstruídos. As linhas seguem a ordem dos arquivos. Arquivos sobrepostos podem repetir mensagens.

## Antes de compartilhar o CSV

A conversão ocorre localmente. Links e anexos não são abertos. O CSV UTF-8 adiciona um apóstrofo antes de possíveis fórmulas de planilha. Revise o texto das mensagens em busca de dados privados e use o [redator de colunas CSV](../csv-column-redactor/) para remover identificadores. Para outras estruturas JSON, experimente o [conversor de JSON para CSV](../json-to-csv-converter/).
