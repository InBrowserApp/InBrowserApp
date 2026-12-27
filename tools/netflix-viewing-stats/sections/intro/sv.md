## Så laddar du ner Netflix-visningshistoriken

Öppna ditt Netflix-konto i en webbläsare. Under Profiler väljer du profilen du vill analysera och öppnar visningshistoriken. Bläddra längst ned och välj Ladda ner alla. Följ [Netflix instruktioner](https://help.netflix.com/sv/node/101917) om menynamnen skiljer sig. Öppna CSV-filen här, vanligtvis `NetflixViewingHistory.csv`. Ingen kontoanslutning behövs.

Använd filen för en profil med rubrik, titel och datum i den ordningen. Den större exporten av kontodata `ViewingActivity.csv` har en annan struktur. Öppna en fil i taget. Analysen sker lokalt och rensning tar bort rapporten från sidan.

## Utforska ditt visningsår

Jämför årsantal eller välj ett år för månadsfördelning. Fäll ut ett aktivt datum för att se upp till tio poster från dagen. Sammanfattningen innehåller upp till fem mest aktiva datum och visar det senaste först vid lika antal. Kopiering av sammanfattningen utelämnar titlarna.

Tre avsnitt på fredagen och en film på lördagen ger fyra poster, två aktiva dagar och en svit på två dagar. En upprepad rad lägger till en post men inte en ny titel eller dag. Titlar jämförs i sin helhet efter att yttre blanksteg tagits bort. Filen innehåller ingen längd och kan inte visa antal tittade timmar eller om du såg klart en film.

## Datum och sviter

Den längsta sviten räknar på varandra följande kalenderdagar med minst en post. Den kan korsa nyår när alla år är valda. Om du väljer ett år begränsas sviten till det året.

Om `03/04/24` kan betyda 4 mars eller 3 april och resten av filen inte avgör ordningen, välj månad eller dag först. Tvåsiffriga år läses som 2000–2099. För redigerade exporter använder du [datumformatomvandlaren](/sv/tools/date-format-converter/) och [CSV-redigeraren](/sv/tools/csv-editor/) för att granska kolumnerna.
