## Como reunir respostas de formulários PDF no Excel

Selecione os formulários PDF preenchidos que você recebeu. Na prévia da pasta de trabalho, confira os nomes dos arquivos de origem e os valores dos campos. Em seguida, selecione **Baixar arquivo do Excel (.xlsx)**. A pasta de trabalho contém uma linha por PDF que pôde ser lido e uma coluna por campo. Se um PDF não tiver campos compatíveis, a lista de arquivos indica o motivo para que você encontre e confira o original.

Por exemplo, se 40 fornecedores devolverem o mesmo formulário de cadastro, você pode consultar os nomes dos contatos, os códigos dos fornecedores e as respostas das caixas de seleção em uma única planilha do Excel. Um texto como `00124` mantém os zeros à esquerda. As caixas de seleção são exportadas como valores booleanos do Excel. Quando há várias opções selecionadas na mesma lista, cada uma aparece em uma linha dentro da mesma célula.

## Quais PDFs você pode usar?

Use formulários PDF interativos, também conhecidos como AcroForms, com campos em que você pode clicar ou digitar. A ferramenta lê campos de texto, caixas de seleção, botões de opção, menus suspensos e caixas de listagem. Campos ausentes ou sem resposta deixam a célula correspondente em branco. Na lista de arquivos, confira quais PDFs foram ignorados por não poderem ser lidos ou por conterem formulários XFA.

Quando um formulário preenchido é impresso ou achatado, os valores dos campos passam a fazer parte da página. Consiga uma cópia interativa salva para incluí-la no lote. Se você precisa das linhas e colunas de uma tabela que aparece em uma página de PDF, use [Extrair tabelas de PDF](/pt/tools/extract-pdf-tables/). Seus formulários são processados no navegador.

## Como os campos são agrupados entre os arquivos?

A pasta de trabalho usa os nomes internos exatos dos campos do PDF, que podem ser diferentes dos rótulos exibidos ao lado deles. Se duas cópias usam o mesmo nome de campo, suas respostas ficam na mesma coluna. Nomes diferentes geram colunas separadas. Use cópias do mesmo modelo para facilitar a comparação e confira a prévia se alguém devolveu uma versão diferente.
