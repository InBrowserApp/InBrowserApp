## Como extrair hiperlinks de um documento Word

Escolha um arquivo `.docx` sem criptografia de até 32 MiB. Pesquise um domínio, frase ou parte do documento. Copie um destino, todos os destinos correspondentes em linhas separadas ou baixe as linhas correspondentes em CSV. O original permanece inalterado.

Por exemplo, um contrato pode mostrar **Ver termos** enquanto o destino real é `https://example.org/terms`. Pesquise `example.org` para revisar cada referência antes de publicar. Links repetidos permanecem separados para localizar cada ocorrência.

## Encontrando um link no Word

A parte do documento é o nome interno do arquivo. O texto principal geralmente fica em `word/document.xml`. Um cabeçalho como `word/header1.xml` é lido uma vez mesmo que apareça em várias páginas. Os números de parágrafo começam em 1 em cada parte e incluem parágrafos vazios e células de tabela. Eles descrevem a estrutura armazenada, não números de páginas impressas.

## Quais links são incluídos?

O extrator lê hiperlinks padrão do Word no texto principal, tabelas, cabeçalhos, rodapés, notas de rodapé e notas de fim. Um destino como `#Appendix` aponta para um indicador no mesmo documento. Links de e-mail mantêm `mailto:` e caminhos relativos permanecem relativos.

URLs em texto simples, códigos de campo, links diretamente associados a imagens ou formas e texto excluído ficam de fora. Para endereços visíveis, cole o texto no [extrator de URL](/pt/tools/url-extractor/). Para notas de revisão, use o [extrator de comentários do Word](/pt/tools/word-comment-extractor/).

O navegador não visita nem valida destinos. Confira-os antes de usar. A exportação CSV pode adicionar apóstrofos para impedir a execução de fórmulas em planilhas. Copie um destino diretamente para preservar o texto original.
