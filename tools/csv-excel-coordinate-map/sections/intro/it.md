## Come mostrare su una mappa le coordinate di CSV ed Excel

Apri un file CSV, XLSX o XLS. Metti le intestazioni nella prima riga compilata e usa due colonne separate per latitudine e longitudine. Se il file Excel ha più fogli, scegli quello che vuoi visualizzare. Lo strumento riconosce intestazioni come `latitude` e `longitude`. Se le intestazioni sono diverse, seleziona tu le colonne. Scegli una colonna per le etichette se vuoi visualizzare il nome di un punto quando lo esamini. Se un file CSV non si apre, salvalo come CSV UTF-8 nel tuo programma di fogli di calcolo e riprova.

## Quali coordinate posso visualizzare?

Usa latitudine e longitudine WGS 84 in gradi decimali. Per esempio, per New York usa `40.7128` come latitudine e `-74.0060` come longitudine. La latitudine va da −90 a 90 e la longitudine da −180 a 180. Se la tabella usa X e Y, assegna X alla longitudine e Y alla latitudine. Le righe con coordinate mancanti o non valide sono incluse nel conteggio delle righe ignorate. Converti prima gli indirizzi o le coordinate est e nord espresse in un sistema proiettato.

## Cosa contiene il file GeoJSON?

Scarica i punti visibili come raccolta di elementi GeoJSON (FeatureCollection). Le coordinate sono memorizzate nell’ordine longitudine, latitudine. Ogni punto esportato conserva come proprietà i valori della riga originale. Puoi aprire il risultato in un GIS o in un visualizzatore GeoJSON. La mappa e l’elaborazione del file funzionano nel browser.
