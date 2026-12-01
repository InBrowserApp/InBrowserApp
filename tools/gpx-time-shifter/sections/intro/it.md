## Spostare gli orari di una traccia GPX

Apri un file `.gpx` e scegli **Applica uno scarto temporale**. Inserisci un valore positivo per posticipare la traccia o uno negativo per anticiparla. Come unità puoi scegliere secondi, minuti, ore o giorni. Questo metodo serve per correggere l’orologio di un dispositivo o una differenza nota di fuso orario.

## Impostare la prima data e ora della traccia

Scegli **Imposta la prima data e ora** se sai quando è iniziata davvero l’attività. Inserisci la nuova data e ora UTC del primo punto con data e ora secondo l’ordine del file. La stessa correzione si applica a tutti i punti della traccia con data e ora, mantenendo gli intervalli tra punti e segmenti.

## Leggere gli orari originali e corretti

L’anteprima mostra in UTC il primo e l’ultimo punto con data e ora. Se un orario di origine include uno scarto rispetto a UTC, lo scarto viene applicato. Gli orari senza fuso specificato vengono interpretati come UTC. Il GPX scaricato registra le date e gli orari corretti in UTC e conserva le frazioni di secondo.

## Scaricare il GPX corretto

Il file scaricato conserva coordinate, quote, struttura della traccia e campi di estensione. Lo strumento aggiorna data e ora dei punti registrati nella traccia. Prova l’esempio per verificare entrambi i metodi prima di aprire il tuo file. L’elaborazione avviene nel browser.
