## Como exportar as alterações controladas do Word para o Excel

Escolha um arquivo do Word (`.docx`) que ainda contenha revisões. Busque pelo nome de um revisor, por uma frase ou por um tipo de alteração. **Copiar lista** copia os resultados como texto sem formatação. **Baixar CSV** salva todos os resultados, inclusive as linhas que ainda não estão visíveis. Abra o CSV no Excel para ordenar por autor ou data. O documento permanece intacto no dispositivo.

Se um revisor trocar **30 dias** por **45 dias** em um contrato, o Word pode registrar a exclusão de “30 dias” e a inserção de “45 dias” separadamente. Busque por **dias** para ver os dois registros. Mover um trecho também pode gerar dois registros, um na origem e outro no destino.

## Como interpretar a lista de revisões

Cada linha representa um trecho marcado pelo controle de alterações. O Word pode dividir uma edição em vários trechos. O autor e a data aparecem como foram salvos e podem ficar em branco. A parte do documento indica o nome do arquivo interno, como `word/document.xml`. Em cada parte, a contagem de parágrafos começa em 1 e inclui parágrafos vazios e os que ficam em células de tabelas. A numeração de páginas e listas não afeta essa contagem.

A ferramenta lê o corpo do documento, cabeçalhos, rodapés, notas de rodapé e notas de fim. Não inclui formatação, mudanças estruturais como a exclusão de uma linha de tabela nem comentários. Uma lista vazia não garante que o arquivo esteja livre de revisões. Para consultar as observações dos revisores, [extraia os comentários do Word](/pt/tools/word-comment-extractor/).

## Posso recuperar alterações aceitas?

Quando você aceita ou rejeita uma alteração e salva o documento, o Word costuma remover o registro da revisão. Se tiver as duas versões, [compare os documentos do Word](/pt/tools/compare-word-documents/) para ver as diferenças de redação. Para preparar uma cópia para compartilhar, confira as opções de [limpeza de documentos do Word](/pt/tools/word-document-cleaner/).

Os campos do CSV que uma planilha poderia interpretar como fórmulas podem receber um apóstrofo de proteção. Confira o arquivo antes de compartilhá-lo, pois ele pode conter texto excluído e nomes de revisores.
