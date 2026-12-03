## Compare valores Lab de referência e medidos

Use esta calculadora Delta E 2000 em lote para conferir medições de cor em provas de impressão, amostras de embalagem ou lotes de produção. Abra um CSV ou cole as linhas de uma planilha. Cada linha associa um valor de referência a uma amostra medida. Compare valores CIELAB obtidos nas mesmas condições de medição, com o mesmo iluminante e observador.

Selecione **Testar com um exemplo** para ver o formato. As colunas obrigatórias são `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` e `measured_b`. Se quiser adicionar um nome ou identificador, use `sample`. As colunas podem aparecer em qualquer ordem.

## Confira as amostras em relação à tolerância

O CIEDE2000 combina mudanças de luminosidade, croma e matiz em um único valor de diferença de cor, o ΔE00. O valor zero indica que as coordenadas Lab informadas coincidem. Use a tolerância definida para o seu trabalho. O par de tons azuis do exemplo tem ΔE00 de 2,0425. Com tolerância de 2, ele precisa ser revisado. Com tolerância de 2,1, ele fica dentro do limite. A comparação usa o resultado sem arredondamento. Amostras com resultado igual ao limite estão dentro da tolerância.

Use **Mostrar linhas para revisar** para encontrar as amostras que ultrapassam a tolerância e as linhas com dados a corrigir. Se uma linha tiver coordenadas Lab ausentes ou ilegíveis, a diferença de cor não é calculada.

## Baixe um relatório de diferença de cor

O CSV de resultados inclui todas as amostras, os dois conjuntos de valores Lab, a tolerância, o resultado ΔE00 e o status. O filtro altera as linhas exibidas na tela. O CSV baixado sempre inclui o lote completo para você compartilhar com um fornecedor ou guardar com os registros de medição. Os dados são processados no navegador.

[Notas de implementação e dados de teste de Sharma, Wu e Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
