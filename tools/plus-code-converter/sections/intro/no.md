## Konverter en Plus Code til GPS-koordinater

En Plus Code, også kalt Open Location Code, angir et rektangulært område. Den kan beskrive en leveringsinngang eller møteplass uten gateadresse. Lim inn en full kode med plusstegn for å få sentrum og begge hjørner. Koordinatene blir i nettleseren.

For eksempel har `8FVC2222+22` sentrum ved `47.0000625, 8.0000625`. Det første tallet er breddegrad og det andre lengdegrad. Alle punkter i cellen har samme kode, så dekoding kan ikke gjenopprette den opprinnelige GPS-målingen.

## Slik bruker du en kort Plus Code

En lokal adresse kan vise bare `2222+22` etterfulgt av et stedsnavn. Oppgi bare koden og et nærliggende punkt som `47, 8` i dette eksempelet. Konvertereren gjenoppretter prefikset ved å finne nærmeste samsvarende celle. Den slår ikke opp stedsnavn.

Den samme korte koden kan vise til mange steder. En fjern referanse kan gi feil resultat. Kontroller koordinatene og del hele koden når mottakeren er et annet sted.

## Velg presisjon

For å lage en kode oppgir du breddegrad og lengdegrad i desimalgrader. For grader, minutter og sekunder bruker du først [koordinatkonvertereren](/no/tools/dms-coordinate-converter/). Med desimalkomma skriver du `47,0000625; 8,0000625`.

Standardlengden på 10 tegn utelater plusstegnet. Cellen er omtrent 14 meter høy og opptil 14 meter bred ved ekvator. Et ellevte tegn deler cellen i fem rader og fire kolonner. Flere sifre forbedrer ikke nøyaktigheten til en GPS-sensor. [Open Location Code-spesifikasjonen](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) definerer opptil 15 signifikante tegn. For et annet rutenett bruker du [Geohash-konvertereren](/no/tools/geohash-encoder-decoder/).
