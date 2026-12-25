## Porque é que a minha data do Excel se transformou num número?

O Excel guarda as datas como contagens de dias. Uma exportação CSV ou uma célula formatada como número pode revelar esse valor. Cole aqui uma coluna para converter cada número numa data e cada data num número de série. Copie os resultados para a folha. As linhas vazias mantêm o alinhamento e os dados ficam no seu navegador.

No sistema **1900**, `40729` corresponde a `2011-07-05`. A parte decimal indica a hora: `40729,5` corresponde a `2011-07-05 12:00:00`. No sentido inverso, `2011-07-05 06:00` dá `40729,25`. As horas são arredondadas ao segundo mais próximo, sem ajuste de fuso horário.

## Que sistema de data devo escolher?

A maioria dos livros usa **1900**, em que `1` é `1900-01-01`. Alguns livros antigos para Mac usam **1904**, em que `0` é `1904-01-01`. Para a mesma data, os números de série diferem em **1 462 dias**. Por exemplo, `2011-07-05` é `39267` no sistema 1904. Se as datas estiverem desviadas cerca de quatro anos, verifique a definição do livro antes de alterar os dados.

Por compatibilidade com folhas de cálculo antigas, o Excel conta um dia bissexto fictício em 1900. O número `59` é 28 de fevereiro e `61` é 1 de março. Este conversor assinala o dia `60` em vez de devolver uma data incorreta.

## Como voltar a colar datas no Excel

Use a ordem ano-mês-dia para evitar ambiguidades. Introduza números sem separador de milhares; o ponto e a vírgula são aceites como separador decimal. Formate as células de destino como **Data** ou **Hora** para apresentar os números de série como datas ou horas. Para manter as datas convertidas exatamente como aparecem, formate as células como **Texto** antes de colar.

Para segundos desde 1970, use o [conversor de carimbos temporais Unix](/tools/unix-timestamp-converter/). Para consultar a formatação original das células, abra o livro no [visualizador de Excel](/tools/xlsx-viewer/).
