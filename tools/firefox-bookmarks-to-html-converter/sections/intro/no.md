## Finn en Firefox-bokmerkekopi

Hvis du fortsatt har Firefox-profilen, åpner du `about:support` og profilmappen. Finn en fil som `bookmarks-2026-04-15_120_example.jsonlz4` i `bookmarkbackups` og kopier den før du begynner. En manuell `.json`-bokmerkekopi fungerer også. En sesjonsfil som `recovery.jsonlz4` inneholder faner og kan ikke brukes her.

## Konverter og importer

Velg eller slipp sikkerhetskopien, kontroller antallet og forhåndsvisningen og last ned HTML-filen. Forhåndsvisningen viser opptil 20 lenker; alle støttede lenker, duplikater og mappehierarkiet inkluderes.

Åpne **Behandle bokmerker → Importer og sikkerhetskopier → Importer bokmerker fra HTML** i Firefox. [HTML-import](https://support.mozilla.org/nb-NO/kb/import-bookmarks-html-file) legger til bokmerker; [Gjenopprett](https://support.mozilla.org/nb-NO/kb/restore-bookmarks-from-backup-or-move-them) erstatter den nåværende samlingen. Importerer du to ganger, kan du få duplikater. HTML-filen kan også importeres i Chrome eller Edge.

## Innhold og personvern

Mapperekkefølge, titler, HTTP- og HTTPS-adresser og gyldige opprettelsesdatoer beholdes. Skillelinjer, interne søk, andre URL-skjemaer og lenker med innebygd pålogging hoppes over; etiketter, nøkkelord og ikoner utelates. Behandlingen skjer lokalt. Hold begge filene private: adresser kan inneholde personopplysninger eller tilgangstokener.

Bruk [Bokmerker til CSV](../bookmarks-to-csv-converter/) med den nedlastede HTML-filen for regneark. Bruk [Chrome-bokmerker til HTML](../chrome-bookmarks-to-html-converter/) for Chromium-profilfiler `Bookmarks` eller `Bookmarks.bak`.
