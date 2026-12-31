## Come ottenere la cronologia delle attività Strava

Sul sito di Strava vai su **Impostazioni → Il mio account**. Nella sezione per scaricare i dati dell’account seleziona **Per iniziare** e richiedi l’archivio. Segui il link ricevuto via email, decomprimi l’archivio e scegli `activities.csv` nella cartella principale. Un singolo file GPX o un foglio di calcolo con le colonne rinominate non è adatto.

Il file viene elaborato in questo browser. Qui non devi effettuare l’accesso né collegare il tuo account. Il riepilogo esclude i nomi, le descrizioni e i percorsi delle attività. Controlla i numeri e le etichette delle attività prima di condividere una copia.

## Confronta anni e sport

Seleziona un anno per vedere la ripartizione delle attività per sport oppure scegli uno sport per confrontare gli anni. Combina i filtri per isolare una stagione di corsa o ciclismo. L’anno è quello della data esportata, senza correzioni per il fuso orario. Ogni riga conta una volta, anche se due righe descrivono lo stesso allenamento.

Ad esempio, una corsa di 5 km e un giro in bici di 20 km danno un totale di 25 km, circa 15,53 miglia. Se selezioni solo la corsa, ottieni 5 km. Per esaminare un singolo percorso registrato, apri il file corrispondente nel [visualizzatore di file FIT](../fit-viewer/).

## Quali misure sono incluse?

L’esportazione standard contiene due colonne per la distanza. Lo strumento usa la seconda, in metri, per evitare il valore arrotondato mostrato sullo schermo. Il tempo in movimento somma i secondi trascorsi in movimento, esclude le soste registrate da Strava e viene mostrato nel formato `hh:mm:ss`. Il dislivello positivo somma i metri di salita senza sottrarre le discese. I totali vengono convertiti prima di essere arrotondati.

Le righe senza un ID attività numerico, un anno di quattro cifre o un tipo di attività vengono ignorate. Le misure mancanti o non valide vengono escluse solo dai rispettivi totali. Un allenamento da fermo può contare come attività senza aggiungere distanza. Per mettere in relazione il tempo e la distanza di una singola corsa, usa il [calcolatore del passo di corsa](../running-pace-calculator/).
