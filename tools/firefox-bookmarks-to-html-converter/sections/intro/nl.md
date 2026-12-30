## Een Firefox-bladwijzerback-up vinden

Heb je het Firefox-profiel nog, open dan `about:support` en de profielmap. Zoek in `bookmarkbackups` naar een bestand zoals `bookmarks-2026-04-15_120_example.jsonlz4` en kopieer het vooraf. Een handmatige `.json`-bladwijzerback-up werkt ook. Een sessiebestand zoals `recovery.jsonlz4` bevat tabbladen en is niet geschikt.

## Converteren en importeren

Kies of sleep de back-up, controleer het aantal en de voorvertoning en download de HTML. De voorvertoning toont maximaal 20 links; alle ondersteunde links, duplicaten en de mapstructuur worden opgenomen.

Open in Firefox **Bladwijzers beheren → Importeren en reservekopie maken → Bladwijzers importeren vanuit HTML**. [HTML importeren](https://support.mozilla.org/nl/kb/import-bookmarks-html-file) voegt bladwijzers toe; [Terugzetten](https://support.mozilla.org/nl/kb/restore-bookmarks-from-backup-or-move-them) vervangt de huidige verzameling. Tweemaal importeren kan duplicaten opleveren. Je kunt HTML ook in Chrome of Edge importeren.

## Inhoud en privacy

Mapvolgorde, titels, HTTP- en HTTPS-adressen en geldige aanmaakdatums blijven behouden. Scheidingslijnen, interne zoekopdrachten, andere URL-schema’s en links met ingebedde inloggegevens worden overgeslagen; labels, trefwoorden en pictogrammen ontbreken. De verwerking gebeurt lokaal. Houd beide bestanden privé: adressen kunnen persoonsgegevens of toegangstokens bevatten.

Gebruik voor een spreadsheet [Bladwijzers naar CSV](../bookmarks-to-csv-converter/) met de gedownloade HTML. Gebruik voor een Chromium-profielbestand `Bookmarks` of `Bookmarks.bak` [Chrome-bladwijzers naar HTML](../chrome-bookmarks-to-html-converter/).
