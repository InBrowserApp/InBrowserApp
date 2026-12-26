## Gjør regnearkrader om til stedsmerker i Google Earth

Åpne en UTF-8 CSV- eller TSV-fil, eller lim inn celler fra Excel eller Google Regneark. Kontroller skilletegn, kolonneoverskrifter og valgte felt. Hver ikke-tomme datarad blir et stedsmerke. Bare valgte kolonner eksporteres. Behandlingen skjer i nettleseren.

Bruk desimalgrader i WGS 84. Sør og vest er negative. Uten overskrifter setter du breddegrad først og lengdegrad deretter. Ved desimalkomma bruker du tabulator eller semikolon mellom kolonnene. For eksempel blir raden `48.8583,2.2945` til `2.2945,48.8583` i KML fordi lengdegrad står først i filen.

## Navn, beskrivelser og baner

Velg en navnekolonne for å merke hvert punkt og en beskrivelseskolonne for ren tekst i informasjonsvinduet. Høyde er valgfri og oppgis i meter over havet. Tom høyde plasserer punktet på bakken.

Velg banealternativet for å koble minst to punkter i radrekkefølge. Linjen følger bakken og ignorerer punktenes høyder. Den følger ikke veier. Rett den første rapporterte feilen før nedlasting. Forhåndsvisningen viser opptil fem punkter, mens den nedlastede filen inneholder alle.

Åpne den lagrede filen i Google Earth eller [KML-viseren](../kml-viewer/). For motsatt konvertering bruker du [KML til CSV](../kml-to-csv-converter/). For en GPS-enhet kan du prøve [CSV til GPX](../csv-to-gpx-converter/).
