## Konvertera kalkylbladskoordinater till GPX

Öppna en UTF-8-kodad CSV- eller TSV-fil eller kopiera celler från Excel eller Google Sheets och klistra in dem här. Kontrollera avgränsaren, alternativet för rubrikrad och de valda kolumnerna. Varje icke-tom post blir en punkt i samma ordning. Förhandsvisningen visar upp till fem punkter. Ladda ned hela GPX 1.1-filen för att importera den till en kompatibel GPS-enhet eller kartapp.

Använd till exempel rubrikraden `name,lat,lon,ele` följd av `Start,48.8583,2.2945,35`. Det skapar en punkt med namnet Start vid 48.8583° nord och 2.2945° öst, på 35 meters höjd.

## Waypoints, rutt eller spår?

- **Waypoints** är fristående platser som campingplatser eller mätpunkter.
- En **rutt** ger en navigeringsapp en ordnad lista med stopp. Appen bestämmer hur man färdas mellan dem.
- Ett **spår** lagrar ett segment av på varandra följande positioner. Använd det för en inspelad färdväg. Konverteraren lägger inte till vägar eller mellanliggande punkter.

## Vilket koordinatformat fungerar?

Använd WGS 84 i decimalgrader. Syd och väst är negativa. Vid decimalkomma, skilj kolumnerna åt med tabbar eller semikolon. Den valfria tidsstämpelkolumnen accepterar värden som `2026-05-01T09:30:00Z`, där Z betyder UTC. Ange en tidsförskjutning om du känner till den lokala tidszonen. Tomma celler för höjd, namn och tid utelämnas.

Kontrollera det första rapporterade felet före export. En rubrikrad räknas som rad 1. Öppna den sparade filen i [GPX-visaren](/sv/tools/gpx-viewer/) för att granska den. Använd [GPX till CSV](/sv/tools/gpx-to-csv-converter/) för att få en tabell från en befintlig inspelning.
