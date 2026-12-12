## Divida um PDF em capítulos ou extraia páginas selecionadas

Abra um PDF e escolha **Dividir por marcadores** para transformar um manual, relatório ou livro com marcadores em arquivos separados por capítulo. Para manter apenas algumas páginas, use **Intervalos de páginas** ou a grade de páginas. Ambos os métodos funcionam localmente no navegador.

## Como dividir um PDF por marcadores

1. Selecione **Dividir por marcadores**. Comece pelo nível 1 para os capítulos principais. Se o PDF tiver marcadores aninhados, o nível 2 incluirá os capítulos e suas subseções.
2. Confira os nomes dos arquivos e os intervalos de páginas. Cada arquivo termina logo antes do início do próximo capítulo. Os números no início dos nomes mantêm os arquivos na ordem das páginas, mesmo quando os títulos se repetem.
3. Escolha **Criar ZIP** e depois **Baixar ZIP** para salvar os PDFs separados.

Por exemplo, se um relatório de 20 páginas tiver marcadores de capítulo nas páginas 3, 8 e 15, o ZIP conterá as páginas preliminares 1–2 e três capítulos nas páginas 3–7, 8–14 e 15–20. Marcadores na mesma página geram apenas uma divisão. Um marcador no meio de uma página inicia o capítulo no topo dessa página.

Ao copiar as páginas, os links diretos para páginas fora de cada arquivo resultante são removidos. Um sumário impresso pode não ter marcadores PDF. Links externos e marcadores sem página de destino são ignorados. Para definir o início dos seus capítulos, adicione marcadores no [Editor de marcadores de PDF](../pdf-bookmark-editor/) ou insira os intervalos manualmente.

## Como os intervalos de páginas funcionam

Use números de página separados por vírgulas e intervalos inclusivos.
`1-3,5,8-10` seleciona as páginas 1, 2, 3, 5, 8, 9 e 10. Uma página só pode
aparecer uma vez na expressão, e intervalos decrescentes como `7-4` são
rejeitados para que a ordem de saída continue clara e previsível.

Para um único PDF de saída, as páginas selecionadas são copiadas para um novo
documento na ordem mostrada pela expressão de intervalo. Para vários PDFs de
saída, "um arquivo por intervalo" mantém cada segmento digitado junto, enquanto
"um arquivo por página" cria um PDF separado para cada página selecionada.

## Observações de privacidade

O PDF é processado localmente no seu navegador e não é enviado por esta
ferramenta. Os links de download gerados são URLs de objeto temporárias que
existem apenas na aba atual. Revise os arquivos resultantes antes de
compartilhá-los, pois as páginas copiadas ainda podem conter metadados
incorporados, anotações, valores de formulário ou conteúdo oculto do documento
original.

## Limitações

PDFs criptografados, protegidos por senha ou danificados podem não abrir na
biblioteca de PDF executada no navegador. Este divisor copia páginas para novos
PDFs, mas não é uma ferramenta de ocultação visual e não garante a remoção de
todos os metadados do documento. Para ocultação legalmente válida, reparo de
acessibilidade ou otimização avançada, use um editor de PDF dedicado depois da
divisão.
