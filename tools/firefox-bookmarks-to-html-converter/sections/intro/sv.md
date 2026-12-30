## Hitta en säkerhetskopia av Firefox-bokmärken

Öppna `about:support` i Firefox och hitta profilmappen. Öppna `bookmarkbackups` och kopiera en daterad `.jsonlz4`-fil från innan bokmärkena försvann. Du kan också använda en manuell `.json`-kopia från biblioteket. En sessionsåterställningsfil innehåller flikar och kan inte användas här.

## Importera HTML utan att återställa hela kopian

Välj säkerhetskopian, granska förhandsvisningen och ladda ner HTML-filen. Öppna Hantera bokmärken i Firefox, sedan Importera och säkerhetskopiera och Importera bokmärken från HTML. [HTML-import](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) lägger till bokmärken och kan skapa dubbletter. [Återställning av en säkerhetskopia](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) ersätter befintliga bokmärken.

## Vad HTML-filen innehåller

Förhandsvisningen visar högst 20 bokmärken. HTML-filen innehåller även titlar och giltiga datum för när bokmärkena lades till.

Konverteraren behåller HTTP- och HTTPS-länkar, mappordning och dubbletter. Interna frågor och länkar med inbäddade inloggningsuppgifter hoppas över. Taggar, ikoner och avgränsare överförs inte. Konverteringen sker i webbläsaren. URL:er kan innehålla privat information, så förvara båda filerna säkert.

Använd [bokmärken till CSV](../bookmarks-to-csv-converter/) för att granska länkar i ett kalkylark. För Chromium-profiler, använd [Chrome- och Edge-konverteraren](../chrome-bookmarks-to-html-converter/).
