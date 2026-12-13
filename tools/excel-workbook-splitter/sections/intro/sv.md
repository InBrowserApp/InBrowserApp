## Dela Excel-blad i separata filer

Välj en lokal `.xlsx`-arbetsbok. Kontrollera bladnamn och använda områden och välj sedan de flikar du behöver. En vald flik laddas ned som en XLSX-fil. Flera flikar laddas ned som en ZIP-fil med en separat arbetsbok per blad. Om du exempelvis väljer January och February får du `January.xlsx` och `February.xlsx`.

Varje fil har ett synligt kalkylblad med sitt ursprungliga fliknamn. Verktyget justerar filnamn som innehåller reserverade tecken eller annars skulle krocka. Din ursprungliga arbetsbok stannar oförändrad på enheten.

## Vad händer med formler?

Varje ny arbetsbok innehåller sparade cellvärden. En formel som hänvisar till en annan flik behåller sitt senast sparade resultat, så att du kan dela en sammanfattning utan källbladet. Själva formeln tas bort. Webbläsaren beräknar inte om arbetsboken. Om resultat saknas blir cellerna tomma. Beräkna om och spara i Excel före uppdelningen om värdena behöver uppdateras.

## Vad bör du kontrollera innan du delar?

Endast synliga kalkylblad är valda från början. Ett dolt eller mycket dolt blad blir synligt om du väljer att exportera det. **Dolda rader och kolumner tas med.** Kontrollera exporterade data, inklusive sparade resultat från andra blad, innan du skickar dem.

Text, tal, datum, vanliga talformat och sammanfogade celler behålls. Färger, typsnitt, diagram, bilder, kommentarer, länkar och arbetsboksinställningar utelämnas. Verktyget accepterar okrypterade XLSX-arbetsböcker. För en äldre fil, använd först [XLS till XLSX](../xls-to-xlsx-converter/).

För att exportera en CSV per blad använder du [exportverktyget för kalkylbladsdata](../spreadsheet-data-export/). För att dela en tabell efter antal rader eller storlek använder du [CSV-delaren](../csv-splitter/).
