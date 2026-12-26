## Slik konverterer du Google Earth-koordinater til CSV

Åpne en KML- eller KMZ-fil og kontroller de første radene. Hver koordinat får sin egen rad. Hvis filen inneholder flere typer, velger du Punkt for å eksportere bare stedsmarkører eller Bane for å liste hjørnepunktene langs en rute. Last ned CSV-filen og åpne den i Excel eller et annet regnearkprogram. Bruk [KML- og KMZ-viseren](../kml-viewer/) for en visuell kontroll.

KML oppgir lengdegrad først. For eksempel blir `-122.4,37.8,12` til breddegrad `37.8`, lengdegrad `-122.4` og høyde `12` meter. Manglende høyde står tom. Verdien kopieres slik den er registrert, uten justering for terreng eller høydemodus.

## Hvorfor vises en stedsmarkør flere ganger?

En bane med ti hjørnepunkter gir ti rader. CSV-filen beholder navn og mappesti for hver koordinat. Kolonnene `placemark`, `part` og `vertex` starter på 1 slik at du kan gjenopprette den opprinnelige rekkefølgen selv om navn gjentas. For et polygon er ring 0 ytterkanten og ring 1, 2 og så videre hullene. Sluttkoordinaten beholdes hvis den finnes. Sportider kobles til koordinater etter posisjon.

CSV-filen bruker UTF-8, komma og faste engelske kolonnenavn. Tekst som kan starte en regnearkformel, får en apostrof foran. Negative koordinater forblir numeriske. Åpne CSV-filen i [koordinatkartet](../csv-excel-coordinate-map/) for å vise radene på kartet igjen.

## Hvilke data er inkludert?

Konverteringen skjer i nettleseren. For KMZ leser konvertereren hoveddokumentet i KML og foretrekker `doc.kml` i roten av arkivet. Nettverkslenker følges ikke. Stiler, bilder, beskrivelser og egendefinerte attributter utelates. Prøv [KML til GeoJSON](../kml-geojson-converter/) for å beholde geometri som kartobjekter.

Hoveddokumentet i KML kan være opptil 8 MiB og inneholde opptil 100 000 koordinater. Gjentatte navn, mappestier og tider er begrenset til totalt 8 millioner tegn. Eksporter enkeltmapper fra Google Earth for større kart.
