## Eksporter en GeoJSON-attributtabell til CSV

Åpne en `.geojson`- eller `.json`-fil, eller lim inn et GeoJSON-objekt av typen Feature eller FeatureCollection. Sjekk forhåndsvisningen, og last ned en CSV-fil i UTF-8 med én rad per objekt. Konvertereren bruker nøklene i `properties` som kolonner. Geometri og objekt-ID-er på øverste nivå vises bare i tabellen hvis den samme informasjonen også finnes i `properties`.

## Behold kolonner og verdier fra alle objekter

Konvertereren tar med en kolonne selv om attributtet bare finnes i noen objekter. Verdier som mangler eller er null, blir tomme celler. Lister og objekter lagres som JSON-tekst i én celle. Tekststrenger med komma, anførselstegn eller linjeskift blir omsluttet av anførselstegn, slik at CSV-filen kan åpnes som en tabell. Lange numeriske ID-er beholder alle sifrene i CSV-filen.

## Åpne CSV-filen i et regneark eller GIS

Bruk CSV-filen i Excel, LibreOffice, QGIS eller et skript for databehandling. Importer kolonner med ID-er som tekst hvis du vil beholde hvert siffer i et regneark. Forhåndsvisningen viser de første radene, slik at du raskt kan sjekke tabellen. Filen genereres i nettleseren og inneholder alle radene.

Hvis et egenskapsnavn eller en tekstverdi ser ut som en regnearkformel, setter CSV-eksporten som standard en apostrof foran teksten. Fjern avmerkingen for **Behandle formler som tekst** for å eksportere den opprinnelige teksten.
