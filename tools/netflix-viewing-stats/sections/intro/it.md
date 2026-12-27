## Come scaricare la cronologia Netflix

Apri il tuo account Netflix nel browser. In Profili scegli il profilo da analizzare e apri la cronologia di visione. Scorri in fondo e seleziona Scarica tutti. Segui le [istruzioni Netflix](https://help.netflix.com/it/node/101917) se le etichette sono diverse. Apri qui il CSV ottenuto, solitamente `NetflixViewingHistory.csv`. Non serve collegare l’account.

Usa il file di un solo profilo con intestazione, titolo e data in quest’ordine. L’esportazione completa dei dati dell’account chiamata `ViewingActivity.csv` ha una struttura diversa. Apri un file alla volta. L’analisi è locale e cancellare il rapporto lo rimuove dalla pagina.

## Esplora il tuo anno di visione

Confronta i conteggi annuali o seleziona un anno per i dettagli mensili. Espandi una data attiva per vedere fino a dieci voci di quel giorno. Il riepilogo include fino a cinque date più attive e mette prima la più recente in caso di parità. La copia del riepilogo esclude i titoli.

Tre episodi il venerdì e un film il sabato danno quattro voci, due giorni attivi e una sequenza di due giorni. Una riga ripetuta aggiunge una voce ma non un nuovo titolo o giorno. I titoli sono confrontati per intero dopo aver rimosso gli spazi esterni. Il file non contiene durata e non può indicare le ore viste o se hai finito un film.

## Date e sequenze

La sequenza più lunga conta giorni di calendario consecutivi con almeno una voce. Può attraversare Capodanno se sono selezionati tutti gli anni. Scegliendo un anno la sequenza è limitata a quello.

Se `03/04/24` può significare 4 marzo o 3 aprile e il resto del file non chiarisce l’ordine, scegli prima mese o giorno. Gli anni a due cifre sono letti come 2000–2099. Per esportazioni modificate usa il [convertitore formato data](/it/tools/date-format-converter/) e l’[editor CSV](/it/tools/csv-editor/) per controllare le colonne.
