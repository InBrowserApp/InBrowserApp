## Kontrollera en CSV-fil före import

Klistra in celler från ett kalkylblad eller öppna en CSV- eller TSV-fil i UTF-8. Bekräfta avgränsaren och stäng av rubrikalternativet om första raden innehåller data. Profilen omfattar alla godkända datarader, upp till 256 KiB, 100 kolumner och 50 000 celler inklusive rubriker. Tomma rader hoppas över. En rad med avgränsare men utan värden räknas ändå.

## Olika värden och värden som förekommer en gång

En kolumn innehåller `A7`, `B8`, `A7` och en tom cell. Antalet tomma celler är **1 av 4 (25 %)**. Det finns **2 olika värden**, eftersom A7 räknas en gång i den summan. Bara **1 värde förekommer en gång**: B8. Expandera kolumnen för att se de fem vanligaste icke-tomma värdena; vid lika antal gäller ordningen de först förekom.

Värden jämförs som exakt text. `01` och `1` skiljer sig åt, liksom stora och små bokstäver. Mellanslag bevaras, så en cell med enbart mellanslag är inte tom. Även `NULL` och `N/A` räknas som text.

## Kan kolumnen vara en nyckel?

Kontrollera innan du [sammanfogar CSV-filer](/sv/tools/join-csv-files/) om antalet olika värden är lika med antalet datarader. Då har varje rad ett eget icke-tomt värde i kolumnen. Upprepade ID:n kan vara giltiga i en orderhistorik. Granska dem i [CSV-redigeraren](/sv/tools/csv-editor/) innan du [tar bort dubbletter](/sv/tools/csv-duplicate-remover/).

Kopiera eller ladda ner sammanfattningen för att dela antal utan exempelvärden. Rapporten innehåller kolumnnamn, så kontrollera om de innehåller känslig information innan du delar den.
