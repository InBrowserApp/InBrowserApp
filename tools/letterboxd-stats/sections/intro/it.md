## Come vedere le tue statistiche di Letterboxd

Esporta i dati dalle [impostazioni dei dati di Letterboxd](https://letterboxd.com/settings/data/). Estrai lo ZIP e scegli `diary.csv` nella cartella principale. Il file rimane nel browser. Puoi caricare l’esempio per provare i grafici anche senza account.

Seleziona un anno per vedere tutti i dodici mesi, compresi quelli senza visioni. Copia il riepilogo per il tuo diario di cinema. Contiene conteggi e voti, senza titoli o tag.

## Che cosa conta come visione?

Ogni voce conta una volta. Se registri due film sabato, hai due visioni in un giorno. Se domenica rivedi uno dei due e lo registri, arrivi a tre visioni in due giorni. Una visione conta come ripetuta solo se nella colonna `Rewatch` compare `Yes`.

I grafici usano `Watched Date` nel formato `YYYY-MM-DD`. Se un foglio di calcolo ha trasformato le date in valori come `03/04/21`, indica se viene prima il giorno o il mese. Gli anni a due cifre rientrano nel periodo 2000–2099. Se hai dubbi, riapri il CSV originale dello ZIP. Un film visto il 31 dicembre e registrato il 2 gennaio rientra in dicembre. `Date` è la data di registrazione e `Year` l’anno di uscita del film. Le voci senza una data di visione valida aumentano il totale delle visioni ma non i giorni.

## Come si calcola il voto medio

Contano solo i voti da mezza stella a cinque stelle, a intervalli di mezza stella. Con 4 stelle, 3½ stelle e una visione senza voto, la media dei due voti è 3,75. La distribuzione mostra quante volte hai dato ciascun voto.

`watched.csv` e `ratings.csv` non contengono la stessa cronologia del diario. Per i dati delle attività esportati da Netflix usa [Statistiche di visione Netflix](../netflix-viewing-stats/).
