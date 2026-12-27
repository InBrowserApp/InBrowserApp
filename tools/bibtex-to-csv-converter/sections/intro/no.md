## Åpne en BibTeX-fil i Excel eller Google Sheets

Eksporter biblioteket fra Zotero eller JabRef som en `.bib`-fil i UTF-8 eller bruk bibliografien fra et LaTeX-prosjekt. Slipp filen her, kontroller forhåndsvisningen og last ned CSV-filen. Importer den med komma som skilletegn. Angi identifikatorkolonner som tekst for å bevare innledende nuller.

Hver oppføring blir én rad i opprinnelig rekkefølge. Gjentatte siteringsnøkler beholdes på separate rader. Konvertereren kjører i nettleseren og godtar filer på opptil 10 MiB og tabeller med opptil én million celler.

## Hva skjer med BibTeX-feltene?

For en oppføring som begynner med `@article{parks2024,` er de to første kolonnene `citation_key` med verdien `parks2024` og `entry_type` med verdien `article`. Feltnavn blir kolonneoverskrifter med små bokstaver. Et felt som `author = {Lee, Kim and Costa, Ana}` blir én celle med **Lee, Kim and Costa, Ana**. Manglende felt forblir tomme.

Ytre klammeparenteser eller anførselstegn fjernes fra enkle verdier. Indre klammeparenteser, LaTeX-kommandoer, makronavn og uttrykk som er koblet sammen med `#` beholdes som tekst. Konvertereren hopper over kommentarer, `@string`-definisjoner og `@preamble`-blokker. Den utvider ikke makroer og arver ikke felt fra andre oppføringer. En innledende apostrof beskytter tekst som et regneark kan tolke som en formel.

## Gå gjennom referanser til en litteraturgjennomgang

Filtrer etter år eller nøkkelord, legg til en kolonne for utvalgsbeslutninger og bruk [verktøyet for å fjerne CSV-duplikater](../csv-duplicate-remover/) til å kontrollere gjentatte DOI-er. Kontroller notater og filbaner til vedlegg før du deler. Behold den opprinnelige bibliografien til siteringer.

For RIS-eksporter bruker du [RIS til CSV-konvertereren](../ris-to-csv-converter/). For å lage en formatert referanseliste bruker du [bibliografikonvertereren](../bibliography-converter/).
