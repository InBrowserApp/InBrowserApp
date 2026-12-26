## Trasformare righe di un foglio in segnaposto Google Earth

Apri un CSV o TSV UTF-8 oppure incolla celle da Excel o Google Sheets. Controlla separatore, intestazioni e campi selezionati. Ogni riga di dati non vuota diventa un segnaposto. Vengono esportate solo le colonne selezionate. L’elaborazione rimane nel browser.

Usa gradi decimali WGS 84. Sud e ovest sono negativi. Senza intestazioni, metti prima la latitudine e poi la longitudine. Con virgole decimali usa tabulazioni o punti e virgola tra le colonne. Per esempio, una riga `48.8583,2.2945` diventa `2.2945,48.8583` in KML perché nel file la longitudine viene prima.

## Nomi, descrizioni e percorsi

Seleziona una colonna nome per etichettare ogni punto e una descrizione per testo semplice nel fumetto informativo. L’altitudine è facoltativa e usa metri sopra il livello del mare. Un’altitudine vuota pone il punto al suolo.

Scegli l’opzione percorso per collegare almeno due punti nell’ordine delle righe. La linea segue il terreno e ignora le altitudini dei punti. Non segue le strade. Correggi il primo errore segnalato prima di scaricare. L’anteprima mostra fino a cinque punti, mentre il file scaricato li include tutti.

Apri il file salvato in Google Earth o nel [visualizzatore KML](../kml-viewer/). Per la conversione inversa usa [KML in CSV](../kml-to-csv-converter/). Per un dispositivo GPS prova [CSV in GPX](../csv-to-gpx-converter/).
