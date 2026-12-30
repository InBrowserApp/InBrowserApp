## Finn en sikkerhetskopi av Firefox-bokmerker

Åpne `about:support` i Firefox og finn profilmappen. Åpne `bookmarkbackups` og kopier en datert `.jsonlz4`-fil fra før bokmerkene forsvant. Du kan også bruke en manuell `.json`-kopi fra biblioteket. En øktgjenopprettingsfil inneholder faner og kan ikke brukes her.

## Importer HTML uten å gjenopprette hele kopien

Velg sikkerhetskopien, kontroller forhåndsvisningen og last ned HTML-filen. Åpne bokmerkebehandling i Firefox, deretter Importer og sikkerhetskopier og Importer bokmerker fra HTML. [HTML-import](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) legger til bokmerker og kan gi duplikater. [Gjenoppretting av sikkerhetskopi](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) erstatter eksisterende bokmerker.

## Hva HTML-filen inneholder

Forhåndsvisningen viser opptil 20 bokmerker. HTML-filen inneholder også titler og gyldige opprettelsesdatoer.

Konverteren beholder HTTP- og HTTPS-lenker, mapperekkefølge og duplikater. Interne spørringer og lenker med innebygde påloggingsdetaljer hoppes over. Etiketter, ikoner og skilletegn overføres ikke. Konverteringen skjer i nettleseren. URL-er kan inneholde privat informasjon, så oppbevar begge filene trygt.

Bruk [bokmerker til CSV](../bookmarks-to-csv-converter/) for å se lenkene i et regneark. For Chromium-profiler bruk [Chrome- og Edge-konvertereren](../chrome-bookmarks-to-html-converter/).
