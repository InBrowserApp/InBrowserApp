## Extraia anexos de e-mails salvos

Abra um e-mail EML, EMLX ou MSG para ver seus arquivos incorporados. Baixe um anexo individual ou selecione vários arquivos e crie um ZIP. Tudo fica no seu navegador; nada é enviado e nenhum conteúdo remoto é carregado.

## Escolha os arquivos de que precisa

Anexos comuns, recursos incorporados à mensagem e e-mails anexados têm rótulos distintos. Os recursos incorporados inicialmente ficam desmarcados, mas você pode incluí-los. Anexos vazios continuam sendo arquivos vazios válidos. Os nomes ajustados para download evitam nomes inseguros e conflitos, enquanto os nomes originais permanecem visíveis.

E-mails RFC 822 anexados são baixados como arquivos EML. Mensagens do Outlook anexadas são salvas como arquivos MSG independentes. Os anexos são baixados como arquivos; seu conteúdo não é visualizado nem executado por esta ferramenta.

## Exporte anexos de um arquivo MBOX

Abra um arquivo `.mbox` exportado do Gmail pelo Google Takeout, do Thunderbird ou do Apple Mail. Se o download estiver em ZIP, extraia primeiro o arquivo MBOX. A ferramenta lê a caixa de correio inteira e coloca os anexos de cada mensagem em uma pasta própria no ZIP. O nome da pasta traz a posição da mensagem na caixa de correio e o assunto, mantendo separados os arquivos com o mesmo nome que vieram de mensagens diferentes.

O ZIP inclui anexos comuns e e-mails anexados. Recursos incorporados ao corpo, como imagens de assinatura, ficam na mensagem original. O resultado indica quantos e-mails foram ignorados porque não puderam ser lidos por completo. Para conferir mensagens individuais antes da exportação, abra o arquivo no [Visualizador MBOX](../mbox-viewer/).

## E-mails compatíveis e limites

Use um e-mail completo, sem criptografia, com seus anexos incorporados. Recursos separados do Apple Mail, arquivos vinculados externamente, mensagens incompletas e anexos ilegíveis não podem ser extraídos. Um corpo de e-mail ilegível não impede a extração quando seus anexos podem ser lidos. A identidade do remetente, a entrega e as assinaturas digitais não são verificadas.

A memória do navegador e os formatos compatíveis determinam o que pode ser processado; não há um limite fixo de tamanho de arquivo ou quantidade de anexos. Para ler a mensagem, use o [Visualizador de e-mails](/tools/email-viewer/). Para salvar o corpo da mensagem, use o [Conversor de e-mail para HTML / texto](/tools/email-content-export/).
