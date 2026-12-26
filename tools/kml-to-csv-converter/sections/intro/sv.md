## Så konverterar du Google Earth-koordinater till CSV

Öppna en KML- eller KMZ-fil och kontrollera de första raderna. Varje koordinat får en egen rad. Om filen innehåller flera typer väljer du Punkt för att bara exportera platsmärken eller Väg för att lista hörnen längs en rutt. Ladda ner CSV-filen och öppna den i Excel eller ett annat kalkylprogram. Använd [KML- och KMZ-visaren](../kml-viewer/) för en visuell kontroll.

KML anger longitud först. Till exempel blir `-122.4,37.8,12` latitud `37.8`, longitud `-122.4` och höjd `12` meter. Saknad höjd lämnas tom. Värdet kopieras som det har registrerats, utan justering för terräng eller höjdläge.

## Varför visas en platsmärke flera gånger?

En väg med tio hörn ger tio rader. CSV-filen behåller namn och mappsökväg för varje koordinat. Kolumnerna `placemark`, `part` och `vertex` börjar på 1 så att du kan återställa ursprungsordningen även när namn upprepas. För en polygon är ring 0 ytterkanten och ring 1, 2 och så vidare hålen. Avslutningskoordinaten behålls om den finns. Spårtider kopplas till koordinater efter position.

CSV-filen använder UTF-8, kommatecken och fasta engelska kolumnnamn. Text som kan inleda en kalkylformel får en apostrof först. Negativa koordinater förblir numeriska. Öppna CSV-filen i [koordinatkartan](../csv-excel-coordinate-map/) för att visa raderna på kartan igen.

## Vilka data ingår?

Konverteringen sker i webbläsaren. För KMZ läser konverteraren KML-huvuddokumentet och föredrar `doc.kml` i arkivets rot. Nätverkslänkar följs inte. Stilar, bilder, beskrivningar och anpassade attribut utelämnas. Prova [KML till GeoJSON](../kml-geojson-converter/) för att behålla geometrin som kartobjekt.

KML-huvuddokumentet får vara högst 8 MiB och innehålla upp till 100 000 koordinater. Upprepade namn, mappsökvägar och tider begränsas till sammanlagt 8 miljoner tecken. Exportera enskilda mappar från Google Earth för större kartor.
