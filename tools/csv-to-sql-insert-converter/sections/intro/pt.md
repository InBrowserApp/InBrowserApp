## Converter linhas CSV em comandos SQL INSERT

Cole os dados ou abra um arquivo CSV ou TSV local em UTF-8. Selecione SQLite ou PostgreSQL, informe a tabela de destino e escolha **Gerar SQL**. O conversor reconhece vírgulas, pontos e vírgulas ou tabulações. Escolha o separador manualmente se a detecção automática escolher outro. Confira os comandos `INSERT` gerados, copie-os ou baixe um arquivo `.sql`. A conversão acontece no navegador.

## Ajustar os dados a uma tabela existente

Informe o nome da tabela como aparece no banco de dados. Você pode informar também o esquema ao qual ela pertence, como `public` no PostgreSQL. Se a primeira linha do CSV contém os nomes das colunas, esses nomes determinam a coluna que recebe cada campo. Se o arquivo não tiver cabeçalho, desative essa opção e organize os campos na ordem das colunas da tabela de destino. Todos os registros de dados devem ter o mesmo número de campos.

## Preservar texto e tratar campos vazios

O conversor coloca os campos entre aspas simples e escapa caracteres quando necessário. Isso inclui valores como `0012`, nomes como `O'Connor` e textos com quebras de linha. Os tipos das colunas de destino determinam como o banco de dados armazena esses valores. Em uma coluna de texto, `0012` mantém os zeros iniciais. Por padrão, campos vazios viram strings vazias. Ative **Inserir NULL nos campos vazios** para inserir o valor SQL `NULL` no lugar.
