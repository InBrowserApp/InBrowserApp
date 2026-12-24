## Kombinera Excel-filer i en arbetsbok

Välj eller släpp minst två XLSX-filer. Ordna arbetsböckerna med pilarna, kontrollera listan med nya flikar och ladda ner `merged.xlsx`. Varje arbetsbok bidrar med sina synliga kalkylblad i ursprunglig ordning. Filerna stannar i webbläsaren.

Om januari och februari båda har ett blad som heter `Sales`, innehåller den nya arbetsboken `Sales` och `Sales (2)`. Dubbla namn jämförs utan hänsyn till stora och små bokstäver. Långa namn kortas vid behov till Excels gräns på 31 tecken.

## Vad händer med formler och dolda data?

Arbetsboken behåller cellvärden och talformat. Formler blir sina senast sparade resultat. Ett resultat kan vara inaktuellt eller tomt om det aldrig sparats. Beräkna och spara varje källa på nytt i Excel före sammanfogning. Diagram, kommentarer, hyperlänkar och visuell formatering tas bort.

Dolda kalkylblad hoppas över. **Dolda rader och kolumner i synliga blad tas med.** Sparade formelresultat kan även avslöja data från ett dolt blad. Kontrollera nedladdningen före delning.

## Vilka arbetsböcker kan jag sammanfoga?

Använd vanliga, okrypterade XLSX-filer. För äldre filer, använd [XLS-till-XLSX-konverteraren](/sv/tools/xls-to-xlsx-converter/). Alla arbetsböcker måste använda samma datumsystem. Blandning av systemen 1900 och 1904 kan förskjuta datum med 1 462 dagar.

Verktyget håller bladen separata. För att stapla rader under en rubrik, exportera bladen som CSV och använd [sammanfoga CSV-filer](/sv/tools/merge-csv-files/). För att spara flikar som separata arbetsböcker, använd [delaren för Excel-arbetsböcker](/sv/tools/excel-workbook-splitter/).
