## Crea un calendario dei compleanni dalla rubrica

Esporta la rubrica in un file **vCard (.vcf)**. Aprilo qui per controllare i compleanni in ordine di mese e giorno. Deseleziona le persone da escludere, poi scarica il file ICS. Per ogni contatto selezionato viene creato un evento annuale che dura tutto il giorno e lascia libera la giornata sul calendario.

Ad esempio, se Alex compie gli anni il 5 marzo, l’evento si ripeterà il 5 marzo di ogni anno. Il calendario include il nome visualizzato nella scheda del contatto, il giorno e il mese di nascita. Sono esclusi l’anno di nascita, l’età, i numeri di telefono, gli indirizzi email e le note.

## Quali date di nascita vengono riconosciute?

Il convertitore legge il primo campo **BDAY** di ogni contatto. Accetta date come `1990-03-05` e `19900305` e date senza anno come `--0305` o `--03-05`. Se manca il nome da visualizzare, usa il nome e il cognome. I contatti senza nome o senza una data di nascita valida vengono ignorati. Le schede duplicate restano separate.

La serie inizia nell’anno in corso. Per il 29 febbraio, inizia dal primo anno bisestile a partire da quello in corso e si ripete solo negli anni bisestili. La data non viene spostata al 28 febbraio o al 1° marzo.

## Importa i compleanni nel calendario

Importa il file scaricato in Google Calendar, Calendario di Apple o Outlook. Con un calendario separato per i compleanni sarà più facile sostituire l’elenco in seguito. Importare due volte il file può creare duplicati. Le notifiche dipendono dalle impostazioni del calendario.

Il calendario rispecchia la rubrica al momento della conversione. Le modifiche successive ai contatti non aggiornano il calendario. Puoi controllare il file nel [visualizzatore di calendari ICS](../ics-calendar-viewer/) o [unire più file VCF](../vcf-merger/) prima della conversione.
