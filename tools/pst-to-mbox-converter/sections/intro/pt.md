## Converter uma pasta PST do Outlook para MBOX

Selecione ou arraste um Arquivo de Dados do Outlook (`.pst`), escolha uma pasta de e-mails, como Caixa de Entrada ou Itens Enviados, e clique em **Exportar para MBOX**. Baixe o arquivo `.mbox` quando estiver pronto. Cada MBOX contém as mensagens da pasta selecionada. Para migrar uma subpasta, selecione-a e repita a exportação. Você pode começar com uma pasta pequena e conferir o resultado no novo aplicativo de e-mail antes de transferir o restante.

Se ainda precisar criar um PST, abra o Outlook clássico para Windows e selecione **Arquivo → Abrir e Exportar → Importar/Exportar → Exportar para um arquivo → Arquivo de Dados do Outlook (.pst)**. Escolha a pasta que deseja salvar. Inclua as subpastas se quiser exportá-las separadamente depois. Se você já tem um backup em PST, abra-o diretamente aqui.

## Importar o MBOX no Apple Mail ou no Thunderbird

- **Apple Mail no Mac**. No Mail, selecione **Arquivo → Importar Caixas de Correio**, escolha **Arquivos no formato mbox** e abra o arquivo baixado. Encontre as mensagens na caixa **Importação** na barra lateral e mova-as para a caixa de correio desejada.
- **Thunderbird**. Instale o [complemento ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). Em **Pastas locais**, clique com o botão direito na pasta de destino, abra o menu do complemento e selecione a opção de importar um arquivo MBOX.

Você também pode abrir o resultado no [Visualizador MBOX](../mbox-viewer/) para conferir as mensagens antes de importar. Para obter um arquivo por e-mail, use o [Conversor de MBOX para EML](../mbox-to-eml-converter/).

## O que a exportação de e-mails preserva

O formato MBOX reúne várias mensagens em um só arquivo. O conversor recria cada e-mail a partir do PST e inclui as datas salvas quando disponíveis, o texto sem formatação e o HTML legíveis e os arquivos anexados à mensagem. Os contatos, os eventos do calendário e as tarefas continuam no PST. As categorias e as regras ficam no Outlook. As datas e os horários salvos são exportados em UTC. Itens incorporados do Outlook e mensagens salvas apenas com o corpo em RTF podem ficar incompletos. Se o conversor indicar que falta conteúdo, compare a pasta exportada com a original antes de usar o resultado como backup.

O navegador lê o PST e cria o MBOX no seu dispositivo. É possível converter um arquivo existente sem entrar em uma conta ou instalar o Outlook. Para um arquivo grande, comece com uma pasta pequena. Se você tem um arquivo de cache OST, exporte um PST pelo Outlook primeiro.
