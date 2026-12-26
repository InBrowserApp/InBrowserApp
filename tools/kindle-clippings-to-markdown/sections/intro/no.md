## Eksporter Kindle-markeringer og notater til Markdown

Hvis Kindle-enheten lagrer `My Clippings.txt`, kobler du den til med USB og ser i documents-mappen. Kopier filen til datamaskinen og åpne den her. Filnavnet kan variere med språket på enheten. Du kan også lime inn noen komplette oppføringer.

Velg en bok eller behold alle valgt. Kopier Markdown til et notat eller lagre `.md`-filen i et Obsidian-hvelv. Lim inn resultatet i [Markdown-forhåndsviseren](/no/tools/markdown-previewer/) for å kontrollere utseendet.

## Slik grupperes oppføringene

Hver blokk begynner med boklinjen, fulgt av en linje som starter med bindestrek og vanligvis inneholder posisjon og dato. Ti likhetstegn (`==========`) skiller oppføringene. Et utklipp med tittelen `Field Notes (A. Reed)` og teksten `Look for the tide line.` gir for eksempel overskriften `## Field Notes (A. Reed)`, originale metadata som et listepunkt og sitatet `> Look for the tide line.`.

Hele boklinjen identifiserer en gruppe, inkludert forfatteren når den er oppgitt. Bøkene vises i rekkefølgen de først forekommer. Innen hver bok beholdes filrekkefølgen, gjentatte oppføringer og bokmerker uten tekst. Metadata beholdes på originalspråket, så du trenger ikke oversette datoer eller posisjonsbetegnelser når enhetsspråket endres.

## Hvorfor en markering kan mangle

Kontroller kildefilen først. Den kan være eldre enn de nyeste markeringene eller inneholde en melding om forlagets utklippsgrense. Konverteren leser bare denne lokale filen og kan ikke hente manglende tekst eller synkronisere Amazon-kontoen. En notatbok eksportert som HTML eller en CSV-tabell har et annet format.

Hvis en blokk mangler tittel eller metadatalinje, kontrollerer du de oppgitte blokknumrene i originalfilen. Tell blokker som ikke er tomme fra 1. Markdown-tegn escapes ved behov slik at teksten ikke blir formatering. Se gjennom private notater før du deler en fil eller [konverterer den til PDF](/no/tools/markdown-to-pdf-converter/).
