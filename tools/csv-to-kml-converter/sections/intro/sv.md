## Gör kalkylbladsrader till platsmarkeringar i Google Earth

Öppna en UTF-8 CSV- eller TSV-fil eller klistra in celler från Excel eller Google Kalkylark. Kontrollera avgränsare, kolumnrubriker och valda fält. Varje icke-tom datarad blir en platsmarkering. Endast valda kolumner exporteras. Bearbetningen sker i webbläsaren.

Använd decimalgrader enligt WGS 84. Syd och väst är negativa. Utan rubriker anger du latitud först och longitud därefter. Vid decimalkomma använder du tabbar eller semikolon mellan kolumner. Exempelvis blir raden `48.8583,2.2945` till `2.2945,48.8583` i KML eftersom longituden står först i filen.

## Namn, beskrivningar och banor

Välj en namnkolumn för varje punkts etikett och en beskrivningskolumn för ren text i informationsrutan. Höjd är valfri och anges i meter över havet. Tom höjd placerar punkten på marken.

Välj banalternativet för att koppla minst två punkter i radordning. Linjen följer marken och ignorerar punkternas höjd. Den följer inte vägar. Åtgärda det första rapporterade felet före nedladdning. Förhandsvisningen visar högst fem punkter, medan den nedladdade filen innehåller alla.

Öppna den sparade filen i Google Earth eller [KML-visaren](../kml-viewer/). För omvänd konvertering använd [KML till CSV](../kml-to-csv-converter/). För en GPS-enhet kan du prova [CSV till GPX](../csv-to-gpx-converter/).
