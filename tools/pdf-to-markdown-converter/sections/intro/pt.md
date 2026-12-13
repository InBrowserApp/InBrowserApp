## Como converter PDF em Markdown

Abra um PDF com texto selecionável. O conversor lê as páginas no seu dispositivo e mostra o código Markdown. Confira os títulos e as listas e copie o resultado para suas notas ou baixe um arquivo `.md` em UTF-8. Você pode revisar a formatação na [prévia de Markdown](../markdown-previewer/).

## Mantenha referências de página nas notas

Ative os números de página para inserir comentários como `<!-- page: 3 -->` antes de cada página. Eles ajudam a encontrar uma citação no documento original e ficam ocultos na maioria das visualizações Markdown. Desative a opção para obter notas contínuas. Isso altera a prévia, o texto copiado e o arquivo baixado.

## Quais PDFs funcionam melhor?

Relatórios, apostilas e artigos de uma coluna com camada de texto dão os melhores resultados. O conversor identifica possíveis títulos pelo tamanho da fonte, une linhas quebradas e reconhece listas simples com marcadores e números. Ele usa escape na pontuação Markdown no código para que colchetes e asteriscos literais continuem legíveis.

As colunas podem se misturar, as células de tabelas podem ser unidas e cabeçalhos ou rodapés podem se repetir. Confira esses pontos no original. Para obter linhas e colunas editáveis, experimente [Extrair tabelas de PDF](../extract-pdf-tables/). Imagens, gráficos, arquivos incorporados e estilos visuais são omitidos.

## E se uma página estiver faltando?

Uma digitalização pode conter apenas uma imagem. As páginas sem texto principal extraível são sinalizadas. Use [OCR para PDF](../pdf-ocr/) para adicionar primeiro uma camada de texto pesquisável e depois abra o PDF resultante aqui. Para texto simples sem sintaxe Markdown, use o [extrator de texto PDF](../pdf-text-extractor/).
