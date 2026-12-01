## Hitta dubblettfiler i en mapp

Välj **Välj mapp** för att söka igenom en mapp och dess undermappar. Prova en nedladdningsmapp, exporterade foton eller en gammal säkerhetskopia. Rapporten grupperar filer med identiskt innehåll och visar sökvägen till varje kopia. Använd **Kopiera sökvägar** för att spara listan för varje grupp medan du granskar filerna i filhanteraren. Sökningen körs i webbläsaren och filerna stannar på din enhet.

## Hur upptäcks dubblettfiler?

Filer med samma storlek är kandidater. Verktyget läser varje kandidat i block och jämför dess SHA-256-kontrollsumma med övriga kandidater av samma storlek. Exempelvis visas `Downloads/photos/beach.jpg` och `Downloads/backup/beach-copy.jpg` i samma grupp om de innehåller samma byte. Ett foto med ändrad storlek, ett redigerat dokument eller en fil som bara har samma namn kan ha annat innehåll.

## Vad betyder storleken på extra kopior?

Verktyget räknar filerna du skulle kunna ta bort om du behöll en kopia per grupp. En grupp med tre kopior av en fil på 4 MiB har två extra kopior på totalt 8 MiB. Grupper med störst extra kopior visas först. Välj sökväg att behålla efter var du använder filen. Flytt och borttagning görs i filhanteraren.
