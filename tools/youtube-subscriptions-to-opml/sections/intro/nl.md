## Je YouTube-abonnementen overzetten naar een RSS-lezer

Kies in Google Takeout ‘YouTube en YouTube Music’ en selecteer je abonnementen in de lijst met opgenomen gegevens. Maak de export, download het archief en pak het uit. Open hier `subscriptions.csv`. De namen van bestanden en mappen kunnen verschillen per taalinstelling van je account.

Gebruik het oorspronkelijke CSV-bestand met de kolommen voor kanaal-ID, kanaal-URL en kanaalnaam in die volgorde. De tool leest het uitgepakte bestand lokaal. De tool logt niet in op je account, uploadt je lijst niet en vraagt geen kanaalpagina’s op.

## Kanalen selecteren en OPML downloaden

In het begin zijn alle geldige kanalen geselecteerd. Zoek op naam of kanaal-ID en vink de kanalen uit die je wilt weglaten. Wil je maar een paar kanalen exporteren? Maak dan het zoekveld leeg, deselecteer alle resultaten en vink de gewenste kanalen aan. Je selectie blijft behouden als je de zoekopdracht wijzigt.

Download het OPML-bestand en importeer het via de importfunctie van je RSS-lezer. De feeds staan bij elkaar in de map ‘YouTube’. In de [OPML-editor](../opml-editor/) kun je ze een andere naam geven of opnieuw indelen. Als je lezer losse feed-URL’s accepteert, kun je de geselecteerde adressen kopiëren. Elk adres staat op een aparte regel.

## Wat gebeurt er met dubbele of ontbrekende kanalen?

Elke unieke kanaal-ID levert één feed-URL op met de vorm `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. De converter bewaart de eerste vermelding van elke ID, gebruikt de ID als de kanaalnaam ontbreekt en slaat rijen zonder geldige ID over. De converter controleert niet of het kanaal nog beschikbaar is.

Een OPML-bestand bevat een lijst met abonnementen en geen video’s. Je YouTube-account blijft ongewijzigd. Gebruik [YouTube-kijkgeschiedenis naar CSV](../youtube-watch-history-to-csv/) voor een overzicht van de video’s die je hebt bekeken.
