## Spreadsheetrijen omzetten in Google Earth-plaatsmarkeringen

Open een UTF-8 CSV- of TSV-bestand of plak cellen uit Excel of Google Spreadsheets. Controleer het scheidingsteken, de kolomkoppen en geselecteerde velden. Elke niet-lege gegevensrij wordt een plaatsmarkering. Alleen geselecteerde kolommen worden geëxporteerd. De verwerking blijft in je browser.

Gebruik decimale graden volgens WGS 84. Zuid en west zijn negatief. Zet zonder koppen de breedtegraad eerst en de lengtegraad tweede. Gebruik bij decimale komma’s tabs of puntkomma’s tussen kolommen. Een rij `48.8583,2.2945` wordt bijvoorbeeld `2.2945,48.8583` in KML omdat de lengtegraad in het bestand eerst komt.

## Namen, beschrijvingen en paden

Selecteer een naamkolom voor het label van elk punt en een beschrijvingskolom voor platte tekst in de informatieballon. Hoogte is optioneel en gebruikt meters boven zeeniveau. Een lege hoogte plaatst het punt op de grond.

Kies de padoptie om minstens twee punten in rijvolgorde te verbinden. De lijn volgt de grond en negeert punthoogten. Ze volgt geen wegen. Herstel de eerste gemelde fout voordat je downloadt. Het voorbeeld toont maximaal vijf punten; het gedownloade bestand bevat alle punten.

Open het opgeslagen bestand in Google Earth of de [KML-viewer](../kml-viewer/). Gebruik [KML naar CSV](../kml-to-csv-converter/) voor de omgekeerde omzetting. Probeer voor een GPS-apparaat [CSV naar GPX](../csv-to-gpx-converter/).
