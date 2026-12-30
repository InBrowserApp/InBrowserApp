## Gjør en sikkerhetskopi om til en importfil

Med en kopi av en gammel Chrome- eller Edge-profil kan du flytte bokmerkene uten å åpne profilen. Velg én fil med navnet `Bookmarks` eller `Bookmarks.bak`, sjekk forhåndsvisningen og last ned `bookmarks.html`. Konverteringen skjer lokalt.

### Hvilken fil skal jeg velge?

- Bruk en kopi. I en Chromium-profilmappe som `Default` eller `Profile 1` ser du etter `Bookmarks` uten filtype. Hvis nettleseren kjører, finner du profilbanen på `chrome://version` eller `edge://version`.
- Hvis `Bookmarks.bak` finnes, kan den inneholde en tidligere versjon. Åpne filene hver for seg og sammenlign. Bare lenker som fortsatt finnes i den valgte filen, kan gjenopprettes.
- En HTML-eksport kan importeres direkte. For en liste med nettadresser eller et regneark bruker du [HTML-generatoren for bokmerker](../bookmarks-html-generator/).

### Importer HTML-filen

Åpne bokmerke- eller favorittbehandlingen i den nye nettleseren. Velg import fra en HTML-fil og finn filen du lastet ned. Importerer du to ganger, kan du få duplikater.

Mappestruktur og rekkefølge bevares. En lenke som ligger i to mapper, blir stående i begge. Bare HTTP- og HTTPS-lenker tas med. Ugyldige oppføringer, nettleserkommandoer, lokale filer og lenker med innebygd brukernavn eller passord utelates. Oppbevar filen trygt siden titler og nettadresser kan inneholde private opplysninger. For å se dem i et regneark kan du [konvertere bokmerker til CSV](../bookmarks-to-csv-converter/).
