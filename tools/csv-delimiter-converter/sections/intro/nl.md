## Het CSV-scheidingsteken wijzigen zonder cellen te splitsen

Plak een tabel of open een CSV-, TSV- of tekstbestand. Controleer het scheidingsteken voor invoer en het aantal kolommen. Bevat je bestand decimale komma’s of verschillende leestekens? Kies dan zelf het scheidingsteken voor invoer. De automatische herkenning kan ernaast zitten, vooral bij één rij of één kolom. Bij een TSV-bestand gaat de converter uit van tabs, tenzij het bestand een ander scheidingsteken aangeeft of je er zelf een kiest.

Kies voor de uitvoer het scheidingsteken dat je importprogramma verwacht. Met **Automatisch** zet je kommagescheiden CSV om naar TSV. Bij invoer met tabs, puntkomma’s of verticale strepen gebruikt de converter komma’s voor de uitvoer. Kopieer de omgezette tekst of download het bestand. De verwerking gebeurt lokaal in je browser.

## Puntkomma’s vervangen door komma’s in een Excel-export

Bij sommige landinstellingen gebruikt Excel de komma als decimaalteken en de puntkomma om kolommen te scheiden. Zo wordt de rij `001;"Lee, Sam";12,50` in kommagescheiden CSV `001,"Lee, Sam","12,50"`. De naam en de prijs blijven elk in één cel staan. Als je zelf alle komma’s of puntkomma’s vervangt, kun je onbedoeld de waarden veranderen.

De converter behoudt de eerste rij, lege velden, lege regels en regeleinden binnen cellen die tussen aanhalingstekens staan. Een dubbel aanhalingsteken dat deel uitmaakt van de tekst in zo’n veld, schrijft de converter twee keer. Ook velden met andere gangbare scheidingstekens of spaties aan het begin of einde kunnen tussen aanhalingstekens komen te staan. Getallen, datums en formules blijven tijdens het omzetten tekst.

## Wat controleer je vóór het importeren?

Gedownloade bestanden gebruiken UTF-8. Een Excel-instructie zoals `sep=;` aan het begin van het bestand bepaalt het scheidingsteken voor invoer en valt weg uit het resultaat. Gebruik voor de invoer UTF-8 of een UTF-16-bestand met een bytevolgordemarkering (BOM). Bij uitvoer met tabs gebruikt de converter dezelfde regels voor aanhalingstekens als bij CSV. Controleer of je importprogramma velden tussen aanhalingstekens ondersteunt.

Spreadsheetprogramma’s kunnen bij het openen van tekstbestanden voorloopnullen verwijderen of formules uitvoeren. Importeer identificatiecodes als tekst en controleer gegevens uit onbetrouwbare bronnen voordat je ze in een spreadsheet opent. Bewerk afzonderlijke cellen met de [CSV-editor](/nl/tools/csv-editor/) of maak een Excel-werkmap met de [CSV/TSV-naar-XLSX-converter](/nl/tools/csv-to-xlsx-converter/). Gebruik voor één lijst [Kommagescheiden lijst omzetten](/nl/tools/comma-separated-list-converter/).
