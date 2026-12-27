## Como exportar favoritos do navegador para uma planilha

No Chrome, abra o Gerenciador de favoritos e escolha **Exportar favoritos** no menu. No Edge, abra Favoritos e escolha **Exportar favoritos**. No Firefox, abra a biblioteca de favoritos e use **Importar e backup** para exportá-los em HTML. Escolha HTML, não um backup JSON do Firefox.

Solte aqui o arquivo HTML em UTF-8, confira a prévia e baixe o CSV. Abra-o no Excel, Numbers ou Google Planilhas para ordenar por pasta ou encontrar URLs repetidas. O conversor lê o arquivo localmente sem visitar páginas salvas nem carregar ícones. O CSV pode conter links privados; confira antes de compartilhar.

## O que o CSV contém

Cada favorito da web ocupa uma linha na ordem original. Os cabeçalhos são `URL`, `Title`, `Folder` e `AddedUTC`. Por exemplo, um favorito na pasta Padrões dentro de Trabalho tem o caminho `Trabalho/Padrões`. Links no nível principal têm a pasta vazia. Endereços repetidos permanecem no arquivo mesmo quando os títulos coincidem.

Nos nomes das pastas, `/` vira `~1` e `~` vira `~0`. O gerador de favoritos usa a coluna extra `FolderEncoding` para restaurar esses caracteres.

O conversor lê `ADD_DATE` como segundos Unix e escreve data e hora UTC quando disponíveis. Datas ausentes ficam em branco. Títulos e caminhos que possam iniciar fórmulas recebem um apóstrofo inicial.

## Quais entradas são ignoradas?

O conversor aceita links HTTP e HTTPS sem credenciais incorporadas. Ele ignora bookmarklets, arquivos locais e páginas de configurações do navegador. Pastas vazias e separadores não criam linhas. O limite é de 20 MiB. Exportações grandes com caminhos longos repetidos também podem exceder o limite de saída.

Para recriar um arquivo de importação após editar a planilha, use o [gerador de HTML de favoritos](/pt/tools/bookmarks-html-generator/). Para coletar links de uma página comum, use o [extrator de links HTML](/pt/tools/html-link-extractor/).
