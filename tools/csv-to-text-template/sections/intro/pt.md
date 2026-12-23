## Como gerar texto a partir de linhas CSV

Cole um intervalo de planilha ou abra um arquivo CSV ou TSV UTF-8. Inclua os nomes das colunas na primeira linha. Escreva sua mensagem e selecione uma coluna para inserir seu marcador no cursor. Cada linha preenche o mesmo modelo uma vez, na ordem original.

Por exemplo, comece com esta tabela.

```csv
Name,Order
Mina,0042
Alex,0075
```

Com `Olá {{Name}}, seu pedido {{Order}} está pronto.`, a primeira mensagem será **Olá Mina, seu pedido 0042 está pronto.** A próxima usa Alex e 0075. Escolha uma linha em branco entre avisos ou uma única quebra de linha para uma lista de produtos. Copie os resultados ou baixe um arquivo TXT.

## Como funcionam os marcadores

Os nomes das colunas diferenciam maiúsculas de minúsculas. Espaços ao redor do nome são removidos. Espaços internos são permitidos, como em `{{First name}}`. Mantenha cabeçalhos únicos e sem chaves ou quebras de linha. Células vazias não inserem nada. Os valores permanecem como texto, então zeros à esquerda são preservados e um valor contendo outro marcador nunca é expandido novamente.

Use aspas em células CSV que contenham vírgulas ou quebras de linha. Linhas vazias entre registros são ignoradas. Se as colunas parecerem incorretas, confira o separador ou corrija os dados no [editor de CSV](/pt/tools/csv-editor/).

## Mala direta em texto simples

Use para lembretes, descrições de catálogo ou listas de referência. O processamento permanece no navegador. A ferramenta não envia mensagens nem executa código de modelo. Revise o resultado antes de compartilhá-lo. Para criar um documento formatado separado para cada linha, use o [preenchedor de modelos Word](/pt/tools/word-template-filler/).
