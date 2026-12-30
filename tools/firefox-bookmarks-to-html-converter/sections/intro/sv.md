## Hitta en säkerhetskopia av Firefox-bokmärken

Om du har kvar Firefox-profilen, öppna `about:support` och profilmappen. Leta i `bookmarkbackups` efter en fil som `bookmarks-2026-04-15_120_example.jsonlz4` och kopiera den innan du börjar. En manuell `.json`-bokmärkesbackup fungerar också. En sessionsfil som `recovery.jsonlz4` innehåller flikar och kan inte användas här.

## Konvertera och importera

Välj eller släpp säkerhetskopian, kontrollera antalet och förhandsvisningen och ladda ner HTML-filen. Förhandsvisningen visar upp till 20 länkar; alla länkar som stöds, dubbletter och mapphierarkin ingår.

Öppna **Hantera bokmärken → Importera och säkerhetskopiera → Importera bokmärken från HTML** i Firefox. [HTML-import](https://support.mozilla.org/sv/kb/import-bookmarks-html-file) lägger till bokmärken; [Återställ](https://support.mozilla.org/sv/kb/restore-bookmarks-from-backup-or-move-them) ersätter den nuvarande samlingen. Två importer kan skapa dubbletter. HTML-filen kan även importeras i Chrome eller Edge.

## Innehåll och integritet

Mappordning, titlar, HTTP- och HTTPS-adresser och giltiga datum då bokmärken skapades bevaras. Avskiljare, interna sökningar, andra URL-scheman och länkar med inbäddade inloggningsuppgifter hoppas över; etiketter, nyckelord och ikoner utelämnas. Bearbetningen sker lokalt. Håll båda filerna privata: adresser kan innehålla personuppgifter eller åtkomsttoken.

För kalkylblad, använd [Bokmärken till CSV](../bookmarks-to-csv-converter/) med den nedladdade HTML-filen. För Chromium-profilfilerna `Bookmarks` eller `Bookmarks.bak`, använd [Chrome-bokmärken till HTML](../chrome-bookmarks-to-html-converter/).
