## Coördinaten uit een spreadsheet omzetten naar GPX

Open een UTF-8 CSV- of TSV-bestand of kopieer cellen uit Excel of Google Sheets en plak ze hier. Controleer het scheidingsteken, de kopregeloptie en de geselecteerde kolommen. Elke niet-lege rij wordt een punt in dezelfde volgorde. Het voorbeeld toont maximaal vijf punten. Download het volledige GPX 1.1-bestand om het te importeren in een compatibel gps-apparaat of een kaartenapp.

Gebruik bijvoorbeeld de kopregel `name,lat,lon,ele` gevolgd door `Start,48.8583,2.2945,35`. Dit maakt een punt met de naam Start op 48.8583° noorderbreedte en 2.2945° oosterlengte, op 35 meter hoogte.

## Waypoints, route of track?

- **Waypoints** zijn afzonderlijke plaatsen zoals campings of landmeetkundige punten.
- Een **route** geeft een navigatie-app een geordende lijst van stops. De app bepaalt hoe je daartussen reist.
- Een **track** bevat één segment van opeenvolgende posities. Gebruik dit voor een vastgelegd traject. De converter voegt geen wegen of tussenpunten toe.

## Welk coördinatenformaat werkt?

Gebruik WGS 84 in decimale graden. Zuid en west zijn negatief. Scheid kolommen met tabs of puntkomma’s als je decimale komma’s gebruikt. De optionele tijdstempelkolom accepteert waarden zoals `2026-05-01T09:30:00Z`, waarbij Z UTC betekent. Geef een tijdzoneverschil op als je de lokale tijdzone kent. Lege cellen voor hoogte, naam en tijd worden weggelaten.

Controleer vóór het exporteren de eerst gemelde fout. Een kopregel telt als rij 1. Open het opgeslagen bestand in de [GPX-viewer](/nl/tools/gpx-viewer/) om het te inspecteren. Gebruik [GPX naar CSV](/nl/tools/gpx-to-csv-converter/) om een tabel uit een bestaande opname te halen.
