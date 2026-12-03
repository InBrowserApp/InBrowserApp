## O que um código de barras GS1 contém

Um código de barras GS1 pode conter vários valores em uma única leitura. Cada identificador de aplicação (AI) informa o significado do valor que vem a seguir. Em `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, o AI (01) indica o GTIN, o (17) a data de validade no formato YYMMDD (AAMMDD), o (10) o número do lote e o (21) o número de série. Os resultados mantêm os zeros à esquerda e mostram um campo por linha.

## Cole a saída do leitor ou uma URL GS1 Digital Link

Cole o texto lido de um código GS1-128, GS1 DataMatrix ou QR GS1. Você também pode usar o texto com parênteses impresso abaixo do código de barras. Uma URL GS1 Digital Link como `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` pode ser analisada diretamente no navegador. Selecione **Copiar campos** para guardar os valores decodificados em um formato fácil de ler.

## Confira os separadores de campos e as datas

Nos dados brutos, um valor de comprimento variável, como o número do lote, é seguido de um separador de grupo quando há outro campo depois dele. Se o leitor omitir o separador, use o texto com parênteses ou configure o leitor para transmiti-lo. O analisador também aceita `{GS}` como separador de grupo visível nos dados brutos. Consulte a referência para distinguir o AI (15), data de durabilidade mínima, do AI (17), data de validade. [Referência de identificadores de aplicação GS1](https://ref.gs1.org/ai/)
