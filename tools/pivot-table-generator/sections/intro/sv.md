## Skapa en pivottabell från CSV

Klistra in celler från Excel eller Google Kalkylark inklusive rubrikraden eller öppna en UTF-8 CSV- eller TSV-fil. Ge varje kolumn ett unikt namn. Om kolumnerna ser fel ut, välj avgränsaren uttryckligen. För en arbetsbok, [exportera först ett blad som CSV](/sv/tools/spreadsheet-data-export/).

För en försäljningsrapport, välj **Region** för rader och **Artikel** för kolumner. Välj **Summa** och använd **Antal** som värde. Om region Norr har två tebeställningar på 2 och 5 och en kaffebeställning på 3, visar raden 7 för te, 3 för kaffe och totalt 10. Välj **Räkna rader** för att räkna de tre beställningarna. Lämna kolumner ovalda för ett resultat per region.

## Totaler och tomma celler

Varje total använder originalposterna. En grupp med 2 och 4 och en grupp med bara 12 har sammanlagt medelvärdet **6**, beräknat som `(2 + 4 + 12) / 3`. Medelvärdet av de två gruppmedelvärdena skulle felaktigt bli 7,5.

Radantal omfattar poster med tomma värden. Summa, medelvärde, minimum och maximum hoppar över tomma värden. Ett tomt resultat betyder att inga poster bidrog. Noll är ett beräknat resultat. Tomma gruppetiketter bildar en egen grupp. Etiketter skiljer mellan stora och små bokstäver och grupper visas i den ordning de först förekommer.

## Kopiera eller ladda ner sammanställningen

Välj decimalpunkt eller komma som används i talen. Ta först bort tusentalsavgränsare, valutasymboler och enheter. Medelvärden avrundas till 12 värdesiffror. Kopiera tabellen som tabbseparerad text eller ladda ner UTF-8 CSV. Exporten innehåller värden utan formler. Etiketter som kan starta formler får en inledande apostrof.

Dina data stannar i webbläsaren. Indatagränsen är 256 KiB, 100 kolumner och 50 000 celler. Vid för många grupper, prova ett mindre detaljerat fält eller filtrera i [CSV-redigeraren](/sv/tools/csv-editor/).
