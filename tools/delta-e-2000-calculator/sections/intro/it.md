## Confronta i colori Lab di riferimento e misurati

Usa il calcolatore Delta E 2000 per verificare le misure di colore di più campioni, ad esempio per prove di stampa, campioni di imballaggio o lotti di produzione. Apri un CSV o incolla le righe di un foglio di calcolo. Ogni riga associa un colore di riferimento a un campione misurato. Le due serie di valori CIELAB devono riferirsi alle stesse condizioni di misura, compresi illuminante e osservatore.

Seleziona **Prova con un esempio** per vedere il formato. Le colonne obbligatorie sono `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` e `measured_b`. Puoi inserire un nome o un identificativo facoltativo in `sample`. L’ordine delle colonne è libero.

## Verifica i campioni rispetto alla tolleranza

CIEDE2000 combina le variazioni di chiarezza, croma e tinta in un unico valore di differenza di colore, indicato con ΔE00. Il valore zero indica che le coordinate Lab inserite coincidono. Usa la tolleranza concordata per il tuo lavoro. La coppia di blu nell’esempio ha un ΔE00 di 2,0425. È da verificare con una tolleranza di 2 e rientra nel limite con una tolleranza di 2,1. La verifica usa il risultato senza arrotondarlo. I campioni con un ΔE00 pari al limite sono entro tolleranza.

Usa **Mostra le righe da verificare** per trovare i campioni fuori tolleranza e le righe con valori da correggere. Per le righe con coordinate Lab mancanti o illeggibili non viene calcolata la differenza di colore.

## Scarica un report sulle differenze di colore

Il CSV dei risultati include tutti i campioni, le due serie di valori Lab, la tolleranza, il ΔE00 e l’esito. Il filtro cambia le righe visibili sullo schermo. Il CSV scaricato contiene sempre l’intero lotto, così puoi condividerlo con un fornitore o conservarlo con il registro delle misure. I dati vengono elaborati nel browser.

[Note di implementazione e dati di prova di Sharma, Wu e Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
