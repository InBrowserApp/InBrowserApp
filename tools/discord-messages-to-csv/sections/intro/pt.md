## Exportar mensagens do Discord para uma planilha

Solicite seus dados em **Dados e privacidade** no Discord e inclua mensagens. Baixe o ZIP no e-mail do Discord. O [guia do Discord](https://support.discord.com/hc/pt-br/articles/360004957991) explica a solicitação e as pastas. Escolha o ZIP ou abra o `messages.json` de um canal. Confira a prévia e baixe o CSV UTF-8. Os arquivos são lidos no navegador; o conversor não entra no Discord nem abre links de anexos.

## Conteúdo de cada linha CSV

O pacote contém mensagens enviadas por você em servidores, grupos e conversas diretas, mas não mensagens excluídas ou respostas de outras pessoas. Datas, texto e quebras de linha são mantidos; links de anexos podem expirar. `Messages/c123456789012345678/messages.json` fornece o ID de canal `123456789012345678`; um JSON avulso deixa esse campo vazio. Importe as duas colunas de ID como **texto** no Excel ou Google Sheets para evitar arredondamentos. Um apóstrofo protege células iniciadas por caracteres de fórmula.

## Limites e privacidade

Use o formato JSON atual; pacotes antigos com apenas transcrições CSV não são aceitos. Limites: 512 MiB por ZIP ou no total, 32 MiB por arquivo de mensagens e 500.000 mensagens. O CSV pode conter conversas privadas e links. Confira no [editor CSV](../csv-editor/) ou [oculte colunas](../csv-column-redactor/) antes de compartilhar.
