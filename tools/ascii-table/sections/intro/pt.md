## Como ler a tabela ASCII

Para encontrar a letra `A`, pesquise pela própria letra ou pelo código em decimal (`65`), hexadecimal (`0x41`), octal (`0o101`) ou binário (`0b01000001`). Ao pesquisar uma única letra, a busca diferencia maiúsculas de minúsculas. O código de `a` minúsculo é 97. O dígito `7` tem o código 55, enquanto o código 7 corresponde a BEL.

O padrão ASCII usa sete bits. A coluna de valores binários acrescenta um zero à esquerda para completar um byte. Para converter textos mais longos, use o [Conversor de texto para binário](/pt/tools/text-to-binary-converter/).

## Tabulações, espaços e quebras de linha

Os códigos de 0 a 31 e o código 127 (DEL) representam caracteres não imprimíveis. A faixa de caracteres imprimíveis começa no espaço (32) e termina em `~` (126). Uma tabulação horizontal (HT) é um único caractere de código 9, mesmo quando parece ocupar vários espaços.

No Unix, as linhas terminam com LF (10). No Windows, é comum usar CR (13) seguido de LF (10). Nas linhas copiadas, esses caracteres e o espaço aparecem como abreviações para que os códigos fiquem visíveis.

## E os códigos acima de 127?

Não existe uma tabela ASCII estendida única. Na codificação Windows-1252, o byte 0x80 representa o símbolo do euro. Em UTF-8, o mesmo símbolo ocupa três bytes, `E2 82 AC`. A codificação UTF-8 preserva os 128 valores originais do padrão ASCII.
