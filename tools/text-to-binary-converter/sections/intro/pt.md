## Converta texto em binário e vice-versa

Digite em qualquer um dos campos. O texto se torna uma sequência de bytes UTF-8 escritos como zeros e uns. Cole uma sequência binária para decodificá-la no outro sentido. Use **Remover espaços** para uma sequência contínua ou **Agrupar bytes** para blocos de oito bits. A conversão ocorre no navegador.

Por exemplo, `Hi` se torna `01001000 01101001`. O primeiro byte é 72 em decimal, o código ASCII de `H`. O segundo é 105, o código de `i`. Mantenha os zeros iniciais para que cada byte tenha oito bits.

## Quantos bits há em um caractere?

Cada caractere ASCII usa um byte em UTF-8. Outros caracteres Unicode podem precisar de mais. Por exemplo, `é` se torna `11000011 10101001` e `😀` ocupa quatro bytes, ou 32 bits. Um símbolo visível também pode conter vários pontos de código Unicode.

Um espaço no texto é um dado e se torna `00100000`. Espaços, tabulações e quebras de linha no campo binário são separadores ignorados na decodificação. Ao editar o texto, as quebras de linha CRLF e CR são normalizadas para LF.

## Por que uma sequência binária falha ao decodificar?

Verifique se o número de bits é múltiplo de oito e se os bytes formam UTF-8 válido. Por exemplo, `11111111` é um byte completo, mas não pode aparecer em texto UTF-8. O conversor processa até 65.536 bytes por vez.

Para converter um número como `72` para a base dois, use o [conversor de bases numéricas](/pt/tools/number-base-converter/). Aqui o texto `72` tem dois caracteres, então produz `00110111 00110010`. Para uma representação textual mais compacta dos bytes, experimente [Base64](/pt/tools/base64-encoder-decoder/).
