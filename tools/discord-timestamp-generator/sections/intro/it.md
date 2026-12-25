## Come aggiungere un timestamp a un messaggio Discord

Scegli il fuso orario dell’evento e inserisci la data e l’ora in quel fuso. Copia un tag e incollalo direttamente nel messaggio, senza accenti gravi. L’anteprima usa il fuso orario del dispositivo. Discord mostra lo stesso istante nel fuso e nella lingua di chi legge, quindi la data può differire di un giorno.

## Quale formato di timestamp Discord usare?

Per annunciare un evento, combina la data e l’ora complete con un conto alla rovescia. Per esempio, `<t:1767225600:F>` e `<t:1767225600:R>` indicano entrambi il 1° gennaio 2026 alle 00:00 UTC. Il primo mostra il giorno della settimana, la data e l’ora. Il secondo cambia man mano che l’evento si avvicina e poi mostra il tempo trascorso.

I [formati di timestamp Discord](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) distinguono maiuscole e minuscole. Usa `t` o `T` per l’ora, `d` o `D` per una data, `f` o `F` per una data con il nome del mese e l’ora e `s` o `S` per una data numerica con ora. L’anteprima approssima le espressioni e gli arrotondamenti di Discord.

## Perché l’ora sembra sbagliata?

Discord usa secondi Unix interi. Incollando i millisecondi si aggiungono tre cifre. Verifica un numero con il [convertitore di timestamp Unix](/it/tools/unix-timestamp-converter/). Nel giorno in cui l’orologio torna indietro, la stessa ora locale può verificarsi due volte. Seleziona lo scarto UTC desiderato prima di copiare. Usa il [pianificatore di riunioni](/it/tools/meeting-time-planner/) per trovare un orario adatto a più città.
