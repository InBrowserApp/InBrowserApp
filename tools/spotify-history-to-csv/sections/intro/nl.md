## Spotify-luistergeschiedenis exporteren naar Excel

Vraag je gegevens aan via de privacyinstellingen van je Spotify-account. Accountgegevens bevatten de recente luistergeschiedenis. Vraag voor oudere afspeelbeurten de uitgebreide streaminggeschiedenis aan. Open de gedownloade ZIP hier of selecteer de JSON-bestanden met geschiedenis samen. Zoek naar namen zoals `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` en `Streaming_History_Audio_2023-2024_0.json`.

Download de CSV en open deze in Excel of Google Sheets. Als alles in één kolom staat, importeer je het bestand als UTF-8 met een komma als scheidingsteken. Elke afspeelbeurt krijgt een eigen rij, ook herhalingen en afspeelbeurten van nul milliseconden. Gebruik één export tegelijk om dubbele telling van overlappende downloads te voorkomen.

## Wat betekent een rij?

De tijdstempel geeft aan wanneer het afspelen eindigde in UTC. De standaardexport is nauwkeurig tot op de minuut. De duur is de afgespeelde tijd, niet de volledige lengte van een track. Bijvoorbeeld: `90000` milliseconden is 90 seconden. Om luistertijd per artiest te vergelijken, tel je de milliseconden op in een draaitabel en deel je door `3600000` voor uren.

## Lege velden en privacy

Als een gegeven ontbreekt of een ongeldige indeling heeft, blijft de cel leeg. Records zonder geldige eindtijd of een niet-negatief geheel aantal milliseconden worden overgeslagen. De CSV laat velden voor account, IP-adres, apparaat en locatie weg. Het bestand toont nog steeds luistergewoonten, dus controleer het voordat je het deelt. Een apostrof beschermt tekst die een spreadsheet als formule zou kunnen interpreteren.

Gebruik [Spotify luisterstatistieken](../spotify-listening-stats/) voor ranglijsten en maandtotalen. Gebruik [CSV/TSV-naar-XLSX-converter](../csv-to-xlsx-converter/) om een Excel-werkmap op te slaan.
