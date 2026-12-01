## Converter JSON Lines para CSV

Cole os dados no formato JSON Lines (JSONL ou NDJSON) ou abra um arquivo UTF-8 do seu dispositivo. Coloque um objeto JSON por linha. Escolha um separador, selecione **Converter para CSV** e copie ou baixe o resultado para usar no Excel, no Planilhas Google ou em outra ferramenta de dados. A conversão acontece no navegador.

## Como os registros viram linhas

Cada objeto vira uma linha. As chaves dos registros viram cabeçalhos de coluna na ordem em que aparecem pela primeira vez. Os campos de linhas posteriores também ganham uma coluna própria. Campos ausentes e valores JSON `null` geram células vazias. Linhas em branco são ignoradas. Os objetos e arrays aninhados continuam no formato JSON em uma única célula, de onde você pode recuperá-los como dados estruturados.

Se o primeiro registro tem `id` e `status` e o segundo tem `id` e `tags`, o resultado terá três colunas, na ordem `id`, `status` e `tags`. Na primeira linha, a célula `tags` fica vazia. Na segunda, a célula `status` fica vazia e a célula `tags` pode conter o array completo `["beta","mobile"]`.

## Abrir o CSV em uma planilha

Use vírgula para um CSV padrão, ponto e vírgula se as configurações de importação exigirem ou tabulação para gerar valores separados por tabulação. Mantenha a opção **Tratar fórmulas como texto** ativada ao abrir registros de origem desconhecida. Ela acrescenta um apóstrofo no início das células de texto e dos cabeçalhos que a planilha poderia interpretar como fórmulas. Desative a opção se o sistema de destino precisar do texto original.
