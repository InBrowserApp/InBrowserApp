## Elencare tutte le date tra due date

Scegli le date iniziale e finale. Lascia **Giorni** con intervallo **1** per ottenere ogni giorno di calendario, oppure scegli **Settimane** e inserisci **2** per una frequenza ogni due settimane a partire dalla prima data. La data finale appare solo se rispetta la frequenza. Per elencare solo i giorni dal lunedì al venerdì o i fine settimana, seleziona i giorni corrispondenti.

Per esempio, da venerdì `2026-05-01` a martedì `2026-05-05`, **Da lunedì a venerdì** restituisce il 1°, 4 e 5 maggio. I festivi sono inclusi. Per contare i giorni lavorativi escludendo festività specifiche, usa il [calcolatore di giorni lavorativi](../business-days-calculator/).

## Cosa succede il 29, 30 o 31?

Le date mensili seguono il giorno originale del mese. Un elenco che inizia il `2024-01-31` prosegue con `2024-02-29`, `2024-03-31` e `2024-04-30`. Partendo dal 30 aprile si ottiene il 30 maggio, anche se il 30 aprile è l’ultimo giorno del mese. Per regole di calendario più complesse, prova il [tester RRULE](../rrule-tester/).

## Incollare le date in Excel o Google Sheets

Il formato predefinito `YYYY-MM-DD` mantiene anni, mesi e giorni in ordine quando sono ordinati come testo. Una data come `03/04/2026` può indicare il 4 marzo o il 3 aprile a seconda delle impostazioni locali. Formatta la colonna di destinazione come testo prima di incollare per conservare la visualizzazione esatta.

Aggiungi la colonna del giorno per inserire il nome dopo una tabulazione. Copia l’elenco o scarica un file di testo UTF-8 con una riga per data. Gli elenchi possono contenere fino a 10.000 date. Le date seguono gli anni bisestili gregoriani e non cambiano con l’ora legale.
