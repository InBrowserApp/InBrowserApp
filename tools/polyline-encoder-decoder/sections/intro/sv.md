## Så avkodar du en rutt

Välj **Avkoda** och klistra in den råa kodade polylinjen från ett ruttsvar. Kopiera koordinaterna eller kontrollera formen på offlinekartan. Varje rad börjar med latitud och sedan longitud. GeoJSON använder omvänd ordning. Om du redan har en GeoJSON-rutt kan du öppna den i [GeoJSON-visaren](../geojson-viewer/).

[Google Maps-exemplet](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=sv) med fem decimaler avkodas till tre punkter:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

För att göra tvärtom, välj **Koda** och ange ett par per rad. Separera värdena med ett kommatecken eller använd semikolon med decimalkomma, som i `38,5; -120,2`. Tomma rader hoppas över. Punkternas ordning spelar roll.

## Vilken precision ska jag välja?

Använd **5** för Googles standardformat för kodade polylinjer och **6** för `polyline6` från tjänster som OSRM. Strängen lagrar inte denna inställning. Fel precision kan ge giltiga koordinater som är tio gånger för små eller för stora. Kontrollera en känd punkt innan du använder resultatet.

Kodningen avrundar koordinaterna till vald precision och lagrar ändringarna mellan punkterna. Avkodningen kan inte återskapa siffror som förlorats vid avrundning. Kartan förbinder punkterna utan att söka efter vägar eller skicka koordinater till en kartserver.

## Varför går det inte att avkoda en polylinje?

Ett omvänt snedstreck i en JSON-sträng visas som `\\`. Tolka först JSON-data och klistra in det faktiska värdet med ett enda omvänt snedstreck per escape-par. Ta inte med citattecken eller ett URL-kodat värde. Verktyget hanterar tvådimensionella polylinjer i Google-format, inte HERE Flexible Polyline.

För ett GPX-spår, lägg till kolumnrubriker för latitud och longitud och använd [CSV till GPX-konverteraren](../csv-to-gpx-converter/).
