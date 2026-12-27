## Öppna en BibTeX-fil i Excel eller Google Sheets

Exportera ditt bibliotek från Zotero eller JabRef som en `.bib`-fil i UTF-8 eller använd bibliografin från ett LaTeX-projekt. Släpp filen här, kontrollera förhandsgranskningen och ladda ner CSV-filen. Importera den med komma som avgränsare. Ange identifierarkolumner som text för att behålla inledande nollor.

Varje post blir en rad i ursprunglig ordning. Upprepade citeringsnycklar behålls på separata rader. Konverteraren körs i webbläsaren och tar emot filer upp till 10 MiB och tabeller med upp till en miljon celler.

## Vad händer med BibTeX-fälten?

För en post som börjar med `@article{parks2024,` är de två första kolumnerna `citation_key` med värdet `parks2024` och `entry_type` med värdet `article`. Fältnamn blir kolumnrubriker med små bokstäver. Ett fält som `author = {Lee, Kim and Costa, Ana}` blir en cell med **Lee, Kim and Costa, Ana**. Saknade fält lämnas tomma.

Yttre klamrar eller citattecken tas bort från enkla värden. Inre klamrar, LaTeX-kommandon, makronamn och uttryck som binds ihop med `#` behålls som text. Konverteraren hoppar över kommentarer, `@string`-definitioner och `@preamble`-block. Den expanderar inte makron och ärver inte fält från andra poster. En inledande apostrof skyddar text som ett kalkylblad kan tolka som en formel.

## Granska referenser för en litteraturöversikt

Filtrera efter år eller nyckelord, lägg till en kolumn för urvalsbeslut och använd [borttagaren för CSV-dubbletter](../csv-duplicate-remover/) för att kontrollera upprepade DOI. Granska anteckningar och sökvägar till bilagor innan du delar. Behåll originalbibliografin för citeringar.

För RIS-exporter använder du [RIS till CSV-konverteraren](../ris-to-csv-converter/). För att skapa en formaterad referenslista använder du [bibliografikonverteraren](../bibliography-converter/).
