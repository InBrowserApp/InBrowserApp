## Come si trova il percorso critico di un progetto?

Inserisci un’attività per riga nell’ordine **nome, durata, predecessori**. Separa i campi con un punto e virgola o una tabulazione. Per esempio, `Sviluppo;3;Progettazione,Revisione` indica che Sviluppo dura tre unità di tempo e può iniziare solo al termine di Progettazione e Revisione. Incolla le righe del foglio di calcolo senza intestazione. I nomi devono coincidere esattamente, ma le righe possono comparire in qualsiasi ordine.

Usa sempre la stessa unità, per esempio ore o giorni lavorativi. Assegna durata 0 alle milestone. I tempi si contano dall’inizio del progetto. Un’attività di due giorni che inizia a 0 finisce a 2, quando può partire la successiva. Il calcolo presuppone risorse disponibili e non prevede interruzioni di calendario o attese aggiuntive tra attività.

Nell’esempio, Pianificazione dura 2 giorni, Progettazione 4 e Sviluppo 3. La milestone Pubblicazione non aggiunge tempo. Il percorso dura **9 giorni**. Stesura e Revisione richiedono in tutto 3 giorni e procedono in parallelo a Progettazione. Sommare tutte le durate sovrastimerebbe la durata del progetto.

## Che differenza c’è tra scorrimento totale e scorrimento libero?

Lo scorrimento totale è il ritardo possibile senza rinviare la fine del progetto. Lo scorrimento libero è il ritardo possibile senza spostare l’inizio al più presto di alcuna attività immediatamente successiva. Tutte le attività senza successori hanno come scadenza la fine del progetto.

Stesura termina a 4 e Revisione può iniziare subito. Stesura ha **1 giorno di scorrimento totale** e scorrimento libero nullo. Un giorno di ritardo sposta Revisione al giorno 5 e permette ancora a Sviluppo di iniziare a 6. Stesura e Revisione condividono quel giorno. Usarlo due volte ritarderebbe la pubblicazione.

## Come gestisce i percorsi di pari durata il metodo del percorso critico (CPM)?

Il calcolo in avanti prende come inizio al più presto la maggiore tra le date di fine al più presto dei predecessori e aggiunge la durata. Il calcolo a ritroso prende come fine al più tardi la minore tra le date di inizio al più tardi dei successori e sottrae la durata. Lo scorrimento totale si ottiene sottraendo l’inizio al più presto dall’inizio al più tardi.

Porta la durata di Revisione da 1 a 2 giorni. Entrambi i rami terminano a 6 e il progetto dura ancora 9 giorni. Usa i pulsanti per esaminare i due percorsi critici. Accorciando un solo ramo, la durata dell’altro resta invariata.
