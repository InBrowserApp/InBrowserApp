## Een route decoderen

Kies **Decoderen** en plak de ruwe gecodeerde polyline uit een routeringsantwoord. Kopieer de coördinaten of controleer de vorm op de offline kaart. Elke regel begint met de breedtegraad, gevolgd door de lengtegraad. GeoJSON gebruikt de omgekeerde volgorde. Heb je al een GeoJSON-route, open die dan in de [GeoJSON-viewer](../geojson-viewer/).

Het [voorbeeld van Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=nl) met vijf decimalen levert bijvoorbeeld drie punten op:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Kies voor de omgekeerde richting **Coderen** en voer één paar per regel in. Scheid de waarden met een komma, of gebruik een puntkomma met decimale komma’s zoals in `38,5; -120,2`. Lege regels worden overgeslagen. De volgorde van de punten is belangrijk.

## Welke precisie moet ik kiezen?

Gebruik **5** voor het standaardformaat van Google voor gecodeerde polylines en **6** voor `polyline6` van diensten zoals OSRM. De tekenreeks slaat deze instelling niet op. Een verkeerde precisie kan geldige coördinaten opleveren die tien keer te klein of te groot zijn. Controleer een bekend punt voordat je het resultaat gebruikt.

Bij het coderen worden de coördinaten afgerond op de gekozen precisie en de verschillen tussen opeenvolgende punten opgeslagen. Decoderen kan verloren cijfers niet terughalen. De kaart verbindt de punten zonder wegen op te zoeken of coördinaten naar een kaartserver te sturen.

## Waarom lukt het decoderen niet?

Een backslash in een JSON-tekenreeks verschijnt als `\\`. Verwerk eerst de JSON en plak de werkelijke waarde met één backslash per ge-escapet paar. Voeg geen aanhalingstekens of URL-gecodeerde waarde toe. Deze tool verwerkt tweedimensionale polylines in Google-stijl, geen HERE Flexible Polyline.

Voeg voor een GPX-track kolomkoppen voor breedte- en lengtegraad toe en gebruik de [CSV-naar-GPX-converter](../csv-to-gpx-converter/).
