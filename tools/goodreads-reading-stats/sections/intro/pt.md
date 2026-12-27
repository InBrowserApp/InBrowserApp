## Seu ano em livros

Na [página de exportação do Goodreads](https://www.goodreads.com/review/import), escolha **Export Library**. Quando o download estiver pronto, salve `goodreads_library_export.csv` e abra o arquivo aqui. Use o arquivo original para evitar que um aplicativo de planilhas altere as datas. Suas resenhas e notas privadas permanecem no navegador.

Compare a quantidade de livros entre anos e escolha um ano para ver os doze meses, incluindo aqueles sem livros concluídos. Copie o resumo para um diário de leitura ou use a [calculadora de plano de leitura](/pt/tools/reading-plan-calculator/) para planejar seu próximo livro.

## Quais livros são contados?

Cada linha com `read` em `Exclusive Shelf` conta uma vez, mesmo que `Read Count` seja maior. A exportação não fornece uma data separada para cada releitura. Um livro com `Date Read` ausente ou inválido conta no total e aparece em **Sem data de conclusão**. A data em que você adicionou um livro à biblioteca pode ser anos anterior e nunca é usada como substituta.

Por exemplo, se você terminou dois livros em janeiro e um terceiro não tem data, o total é três. Janeiro mostra dois. Confira as datas no [editor CSV](/pt/tools/csv-editor/) se um ano parecer incompleto.

## Como páginas, avaliações e autores são contados

O total de páginas soma os números inteiros positivos de `Number of Pages`. Se os três livros têm 240, 310 e um número desconhecido de páginas, o total é **550 páginas de dois livros**. A média usa `My Rating` de 1 a 5. As avaliações 5, 4 e 0 resultam em **4,5 de 5**, pois zero significa sem avaliação.

A lista mostra até cinco nomes de `Author`, classificados por livros lidos. Grafias diferentes contam separadamente. Coautores listados apenas em `Additional Authors` são excluídos.
