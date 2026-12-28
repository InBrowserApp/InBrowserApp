## Come esportare i dati di Salute di Apple in CSV

1. Su iPhone apri Salute, tocca la foto del profilo o le iniziali e scegli **Esporta tutti i dati sanitari**. Salva il file ZIP.
2. Decomprimi l’archivio e apri `export.xml` dalla cartella Salute di Apple estratta. Lascia da parte `export_cda.xml` e i file dei percorsi.
3. Controlla l’anteprima. Scegli tutti i tipi o uno solo, come `StepCount` o `HeartRate`, e scarica il CSV. Per una cronologia ampia lascia aperta la scheda mentre il browser legge il file.

## Cosa contiene ogni riga?

Ogni `Record` di primo livello diventa una riga con tipo HealthKit completo, valore, unità, date di inizio e fine, data di creazione, nome e versione della fonte quando disponibili. I timestamp originali mantengono gli scostamenti di fuso orario. Per esempio, un record `HKQuantityTypeIdentifierStepCount` con valore `240` e unità `count` rappresenta 240 passi nell’intervallo registrato. I valori di categoria, come le fasi del sonno, possono essere testo senza unità.

Il CSV raggruppa le righe per tipo e mantiene l’ordine originale all’interno di ciascun tipo. Esclude metadati annidati, riepiloghi degli allenamenti, anelli attività, percorsi e documenti clinici. Non include il profilo personale. Mantieni privato il file scaricato.

## Perché il totale dei passi può differire dall’app Salute?

Un iPhone e un Apple Watch possono registrare la stessa camminata. Il convertitore conserva entrambi i campioni senza risolvere le sovrapposizioni o dare priorità alle fonti. Filtra per fonte e controlla gli intervalli prima di sommare i valori.

Il CSV UTF-8 usa virgole e protegge le celle simili a formule con un apostrofo iniziale. Importa le colonne delle date come testo per mantenere gli scostamenti originali. Usa l’[editor CSV](/it/tools/csv-editor/) per piccoli estratti o [converti CSV in Excel](/it/tools/csv-to-xlsx-converter/) per creare una cartella di lavoro.
