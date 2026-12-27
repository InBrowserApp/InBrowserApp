## Como converter uma coluna de datas para YYYY-MM-DD

Copie uma coluna de datas da planilha sem o cabeçalho. Cole aqui, escolha a ordem de entrada e selecione `YYYY-MM-DD` para datas ISO 8601. Por exemplo, com o dia primeiro, `9/2/2024` se torna `2024-02-09`. As linhas vazias permanecem no lugar, permitindo colar os resultados ao lado da coluna original.

Para manter a formatação exata e os zeros iniciais, defina as células de destino como texto simples antes de colar. Você também pode baixar as datas em um arquivo TXT. A conversão ocorre no navegador.

## 03/04/2026 significa março ou abril?

Com `DD/MM/YYYY`, a data é 3 de abril. Com `MM/DD/YYYY`, é 4 de março. O modo automático verifica cada linha separadamente e pede que você escolha a ordem quando as duas interpretações são possíveis. Uma barra sozinha não revela a convenção usada pelo remetente.

Para oito dígitos sem separadores, escolha explicitamente a ordem. Por exemplo, `20240229` com o ano primeiro é 29 de fevereiro de 2024. O mesmo dia em 2023 é inválido. Os anos vão de `0001` a `9999` no calendário gregoriano. A ferramenta muda a escrita sem deslocar datas entre fusos horários.

## Quais datas posso colar?

Use datas numéricas sem horários. Para um valor como `45292`, use o [conversor de datas do Excel](../excel-date-converter/). Para segundos ou milissegundos desde 1970, use o [conversor de timestamp Unix](../unix-timestamp-converter/). Para criar um novo intervalo de datas, experimente o [gerador de lista de datas](../date-list-generator/).
