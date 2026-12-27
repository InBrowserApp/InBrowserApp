## Come combinare due colonne riga per riga

Incolla un elenco in ogni colonna, nello stesso ordine. La prima riga di un elenco viene unita alla prima dell’altro, la seconda alla seconda e così via. Puoi associare nomi a indirizzi email, unire nomi e cognomi o aggiungere etichette a codici prodotto senza una formula del foglio di calcolo.

Per esempio, incolla questi codici prodotto ed etichette in colonne separate. Scegli **Personalizzato** e inserisci `-` con uno spazio su ciascun lato del trattino.

| Prima colonna | Seconda colonna | Testo combinato |
| ------------- | --------------- | --------------- |
| A01           | Blue            | A01 - Blue      |
| A02           |                 | A02 -           |
| A03           | Red             | A03 - Red       |

La riga vuota mantiene `Red` associato ad `A03`. Anche il secondo risultato termina con il separatore, incluso lo spazio finale.

## Cosa succede se gli elenchi hanno lunghezze diverse?

L’elenco più lungo determina il numero di righe del risultato. Le voci mancanti restano vuote e il separatore rimane su ogni riga. Una sola interruzione di riga alla fine di una colonna chiude l’ultima riga. Ogni interruzione aggiuntiva aggiunge una riga vuota. Gli spazi e le voci duplicate vengono conservati.

Scegli **Tabulazione** per incollare in due colonne di un foglio di calcolo, **Spazio** per i nomi o **Nessuno** per unire direttamente frammenti di codice. Usa **Scambia colonne** per invertire l’ordine. Copia il risultato o scarica un file di testo UTF-8. I valori sono testo semplice: controlla i dati non attendibili prima di incollarli in un foglio di calcolo che valuta le formule.

## Quando l’ordine delle righe è diverso

Se gli elenchi sono ordinati diversamente, puoi [unire file CSV tramite una colonna corrispondente](../join-csv-files/), come un ID prodotto. Per associare ogni elemento a tutte le opzioni possibili, usa il [generatore di combinazioni di elenchi](../list-combination-generator/). Per accodare interi documenti, [unisci file di testo](../merge-text-files/).
