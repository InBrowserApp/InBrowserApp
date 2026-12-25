## Så konverterar du en Markdown-tabell till CSV

Klistra in Markdown-källtexten från en README-fil, en anteckning eller ett chattsvar. Du kan också öppna en `.md`-fil i UTF-8. Om det finns flera tabeller väljer du rätt tabell med hjälp av kolumnrubrikerna. Förhandsgranskningen visar högst 10 rader. När du kopierar eller laddar ned får du hela den valda tabellen inklusive rubrikraden.

Den här tabellen har två kolumner. Kolontecknet högerjusterar antalen i Markdown.

```markdown
| Artikel   | Antal |
| --------- | ----: |
| Te, grönt |     2 |
| Kaffe     |     3 |
```

Raden för justering utelämnas i CSV-filen. Kommatecknet i det första artikelnamnet stannar i fältet mellan citattecknen.

```csv
"Artikel","Antal"
"Te, grönt","2"
"Kaffe","3"
```

## Varför saknas en tabell eller visas extra kolumner?

Använd tabeller i GitHub-format med lodräta streck, en rubrikrad och en avgränsningsrad med samma antal kolumner. Lämna en tom rad före och efter tabellen för att skilja den från texten. Tabeller i kodblock räknas som exempel. Ta bort de grava accenterna runt kodblocket för att konvertera tabellen. Om du kopierade tabellen som den visas på en webbsida kan du [konvertera HTML-tabellen till CSV](/sv/tools/html-to-csv-converter/).

Skriv `A \| B` för att behålla ett lodrätt streck i en cell. Sätt ett omvänt snedstreck före strecket även i kod i löpande text. Verktyget behåller länktexter och kod i löpande text, tar bort markeringar för betoning och dubblerar citattecken i CSV-fälten.

## Öppna filen i ett kalkylprogram

Den nedladdade filen har en byteordningsmarkering (BOM) för UTF-8 som hjälper kalkylprogram att läsa bland annat å, ä och ö korrekt. Värden som liknar formler får en inledande apostrof. Importera id-nummer som text för att behålla inledande nollor. Använd [CSV-redigeraren](/sv/tools/csv-editor/) för att ändra värden eller [Markdown-tabellredigeraren](/sv/tools/markdown-table-editor/) för att konvertera åt andra hållet.
