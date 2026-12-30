## Como exportar um quadro do Trello para CSV

Abra o menu do quadro no Trello, escolha **Imprimir, exportar e compartilhar** e exporte JSON. Salve o arquivo e abra-o aqui. Confira a prévia e baixe o CSV. Se tiver um ZIP do espaço de trabalho, extraia primeiro o JSON de um quadro.

O [guia de exportação do Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) explica que membros do quadro podem exportar JSON. A exportação CSV integrada exige um espaço de trabalho Premium. Este conversor lê o arquivo localmente sem se conectar à sua conta.

## O que cada linha contém

Cada linha representa um cartão na ordem do arquivo. Por exemplo, um cartão atribuído a Ana e Sam na lista Revisão permanece em uma linha. Os nomes dos membros compartilham uma célula, separados por ponto e vírgula. Listas e membros são associados por ID. Um ID sem correspondência permanece visível. Etiquetas sem nome usam a cor quando disponível.

O CSV usa cabeçalhos em inglês. Ele inclui descrições, IDs dos cartões, links, datas de início e entrega, conclusão do prazo e última atividade. As datas mantêm o fuso horário original. Cartões arquivados são incluídos. Filtre `Card archived` e `List archived` separadamente para excluir cartões arquivados e cartões em listas arquivadas.

## Antes de compartilhar a planilha

Cartões sem nome utilizável são ignorados. Comentários, anexos, campos personalizados e itens de checklist são excluídos. O CSV serve para relatórios e não restaura o quadro. Um apóstrofo é adicionado antes de texto que possa ser interpretado como fórmula.

Revise descrições privadas e nomes dos membros no [editor CSV](../csv-editor/) ou [remova colunas confidenciais](../csv-column-redactor/) antes de compartilhar. Para criar uma pasta de trabalho do Excel, [converta o CSV para XLSX](../csv-to-xlsx-converter/).
