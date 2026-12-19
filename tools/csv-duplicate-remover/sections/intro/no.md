## Fjern dupliserte rader fra CSV

Lim inn et regnearkområde eller åpne en UTF-8-fil. Sjekk skilletegnet i forhåndsvisningen, særlig når dataene inneholder desimalkomma. Overstyr automatisk gjenkjenning hvis kolonnene ser feil ut. Slå av **Første rad er overskrift** hvis første post inneholder data. Tomme linjer hoppes over, men linjeskift i anførselstegn tilhører feltet.

**Hele raden** sammenligner alle felt. For å finne gjentatte bestillinger eller kontakter, velg **Valgte kolonner** og en bestillings-ID eller e-postadresse. Flere kolonner danner en kombinert nøkkel, for eksempel bestillings-ID og varekode. Hvis et valgt felt er tomt, beholdes raden separat for å unngå å slå sammen urelaterte poster.

## Hvilken post skal beholdes?

Anta at radene er `A7,Te,2`, `B8,Kaffe,1` og `A7,Te,5`. Alle tre er ulike som hele rader. Sammenligning av første kolonne med siste treff beholdt gir `B8,Kaffe,1` etterfulgt av `A7,Te,5`. Visningen av fjernede rader inneholder `A7,Te,2`. Siste betyr sist i inndataene, så sjekk rekkefølgen før oppdateringer.

Sammenligningen er nøyaktig. Store og små bokstaver, mellomrom og innledende nuller teller. `007` og `7` er forskjellige. Bruk [CSV-redigereren](/no/tools/csv-editor/) til å rette uensartede oppføringer før sammenligning.

## Kontroller og eksporter

Bytt mellom beholdte og fjernede rader for å se de første ti av hver. Kopiering og nedlasting eksporterer alle rader i aktivt utvalg i kilderekkefølge med samme skilletegn og valgfri overskrift. Anførselstegn kan endres. Formellignende tekst beholdes, så importer ukjente filer som tekst i regneark.

Behandlingen skjer i denne nettleseren. Grensen er 256 KiB UTF-8-tekst, 100 kolonner og 50 000 celler inkludert overskrift. For å rense flere eksporter sammen, [slå sammen CSV-filene](/no/tools/merge-csv-files/) først.
