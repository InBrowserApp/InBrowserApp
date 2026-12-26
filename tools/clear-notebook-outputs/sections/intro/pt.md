## Como limpar todas as saídas de um notebook Jupyter

Escolha um arquivo `.ipynb` UTF-8 no formato de notebook 4. Baixe a cópia limpa e abra-a no JupyterLab ou VS Code. O arquivo original permanece inalterado. Você também pode conferir a cópia no [visualizador de notebooks](../notebook-viewer/).

Por exemplo, se uma célula imprime um log e exibe um gráfico, ambas as saídas desaparecem. O código que as produziu permanece. Execute a célula novamente em um ambiente adequado para gerar os resultados outra vez. Limpar gráficos incorporados grandes pode reduzir o notebook e facilitar a revisão de alterações de código no Git.

## O que muda no arquivo?

Cada célula de código recebe uma lista `outputs` vazia e um `execution_count` nulo. Isso limpa resultados salvos, incluindo rastreamentos de erro, mesmo em células recolhidas. A ferramenta também remove `metadata.widgets` do notebook para que dados salvos de widgets interativos não acompanhem a cópia.

Ordem das células, IDs, texto-fonte, anexos e outros metadados permanecem intactos. Confira se contêm segredos ou dados pessoais antes de compartilhar. Limpar saídas não apaga o histórico do Git. Para um relatório com os gráficos ainda visíveis, [exporte o notebook original para PDF](../ipynb-to-pdf-converter/).
