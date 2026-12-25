## Hitta formler i en Excel-arbetsbok

Välj en XLSX- eller XLSM-fil för att lista cellformler, även på dolda kalkylblad. Begränsa listan till ett blad eller sök efter text som `SUM(`, `#REF!` eller en celladress. Sökningen matchar delar av formeln eller adressen och följer inte beroenden.

Om en budget exempelvis visar `1500` i `B4` kan du kontrollera om cellen innehåller `=SUM(B2:B3)`. En manuellt inmatad summa visas inte. Använd [kalkylbladsvisaren](../xlsx-viewer/) för att granska närliggande celler eller [jämför Excel-arbetsböcker](../compare-excel-workbooks/) för att se ändringar mellan versioner.

## Kopiera en formel eller exportera träffar

Kopiera en enskild formel med inledande `=`. Om du klistrar in den i ett kalkylblad kan formeln köras, så kontrollera den först. CSV-filen innehåller alla träffar, även de under den synliga listan. Formeltext får en inledande apostrof så att den kan granskas som text.

## Så läser du sparade resultat

Arbetsboken stannar i webbläsaren. Verktyget kör inte makron och räknar inte om formler. Sparade resultat kan saknas eller vara inaktuella. Räkna om och spara arbetsboken i Excel för att uppdatera dem.

Formler använder filens funktionsnamn och avgränsare, som kan skilja sig från dina Excel-inställningar. Delade formler rekonstrueras, så kontrollera citerad text som `"Q1"` som liknar en celladress. Matrisformler kan visas endast i startcellen. Definierade namn och regler för villkorsstyrd formatering ingår inte.
