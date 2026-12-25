## Como adicionar um timestamp a uma mensagem do Discord

Escolha o fuso horário do evento e introduza a data e a hora nesse fuso. Copie uma tag e cole-a diretamente na mensagem, sem acentos graves. A pré-visualização usa o fuso horário do seu dispositivo. O Discord mostra o mesmo instante no fuso horário e no idioma de cada leitor, pelo que a data pode variar um dia.

## Que formato de timestamp do Discord devo usar?

Para anunciar um evento, combine a data e hora completas com uma contagem decrescente. Por exemplo, `<t:1767225600:F>` e `<t:1767225600:R>` referem-se ambos a 1 de janeiro de 2026 às 00:00 UTC. O primeiro mostra o dia da semana, a data e a hora. O segundo muda à medida que o evento se aproxima e depois mostra o tempo decorrido.

Os [formatos de timestamp do Discord](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) distinguem maiúsculas de minúsculas. Use `t` ou `T` para a hora, `d` ou `D` para uma data, `f` ou `F` para uma data com o nome do mês e a hora, e `s` ou `S` para uma data numérica com hora. A pré-visualização aproxima as expressões e os arredondamentos do Discord.

## Porque é que a hora parece errada?

O Discord usa segundos Unix inteiros. Ao colar milissegundos, são adicionados três algarismos. Verifique um número com o [conversor de timestamps Unix](/pt/tools/unix-timestamp-converter/). No dia em que o relógio atrasa, a mesma hora local pode ocorrer duas vezes. Selecione o desvio UTC pretendido antes de copiar. Use o [planeador de reuniões](/pt/tools/meeting-time-planner/) para encontrar uma hora adequada a várias cidades.
