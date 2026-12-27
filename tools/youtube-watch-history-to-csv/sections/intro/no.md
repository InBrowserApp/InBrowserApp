## Eksporter YouTube-seerloggen til Excel

Velg YouTube og YouTube Music i Google Takeout og inkluder loggen. Velg JSON for tidsstempler som er lettere å sortere. Last ned og pakk ut arkivet. Velg `watch-history.json` eller `watch-history.html` i loggmappen. Filnavnet kan være oversatt. Bruk seerloggen, ikke søkeloggen.

Kontroller forhåndsvisningen og last ned CSV-filen. Importer den til Excel som UTF-8 med komma som skilletegn. Sett ID- og tidskolonnene til tekst for å bevare originalverdiene. For en Excel-arbeidsbok bruker du [CSV til XLSX](../csv-to-xlsx-converter/).

## Hva representerer hver rad?

Hver oppføring med en gjenkjent YouTube-videolenke får en rad i filrekkefølge. Har du sett én video tre ganger, får du tre rader. Grupper etter `video_id` for å telle gjentatte visninger eller `channel` for å se de vanligste kanalene. En loggoppføring viser ikke hvor lenge du så på.

- `watched_at` beholder den eksporterte tiden. JSON inneholder vanligvis et UTC-tidsstempel. HTML kan vise lokal dato og tidssone.
- `video` beholder den lenkede tittelen i HTML eller registrert aktivitetstekst i JSON, som kan inneholde et ord som «Sett». `video_url` bevarer lenken.
- `channel` og `channel_url` er tomme når de mangler. Oppføringer uten brukbar videolenke, inkludert enkelte fjernede videoer, hoppes over.

## Før du deler CSV-filen

Konverteren kjører lokalt og åpner aldri lenker. Den setter en apostrof foran mulige regnearkformler (`video_id = '-abcdefghij`). Titler og lenker kan fortsatt avsløre private interesser. Kontroller filen i [CSV-redigereren](../csv-editor/) før deling.
