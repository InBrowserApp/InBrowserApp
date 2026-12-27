## Divida um relatório de largura fixa em colunas

Um arquivo de largura fixa armazena cada campo em uma posição conhecida. Um nome pode conter espaços e um valor ausente pode ocupar uma coluna inteira de preenchimento. Use as larguras do layout de registro para dividir cada linha sem adivinhar onde os valores terminam.

Cole os registros ou abra um arquivo UTF-8. Informe as larguras em caracteres, incluindo o preenchimento. Com `4,12,*`, o primeiro campo ocupa os caracteres 1 a 4, o segundo de 5 a 16 e o último tudo a partir da posição 17.

## Exemplo com vírgula em um nome

Após remover espaços ao redor dos campos, o CSV fica assim.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

O conversor coloca campos com vírgulas entre aspas e duplica aspas duplas internas. Desative a remoção de espaços para manter o preenchimento. Linhas vazias são ignoradas. Linhas curtas mantêm o texto disponível e deixam campos ausentes vazios. Se um registro for longo demais, ajuste as larguras ou acrescente uma coluna curinga final antes de exportar.

## Confira a estrutura do arquivo

As larguras contam pontos de código Unicode. Um caractere largo pode ocupar duas posições na tela e um acento combinado pode usar um ponto de código extra. Layouts baseados em bytes podem ter limites diferentes. Para codificação antiga, use primeiro o [conversor de codificação de texto](/pt/tools/text-encoding-converter/). Para dados separados por tabulação, use o [conversor de delimitador CSV](/pt/tools/csv-delimiter-converter/).

A conversão ocorre localmente. Planilhas podem remover zeros iniciais ou executar fórmulas. Importe identificadores e campos não confiáveis como texto. Use o [editor CSV](/pt/tools/csv-editor/) para examinar os registros convertidos.
