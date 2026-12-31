## Eksporter Google Huskeliste til Excel eller Google Regneark

Fjern avmerkingen for alle produkter i [Google Takeout](https://takeout.google.com/), velg Google Huskeliste og opprett en eksport. Last ned og pakk ut arkivet. Åpne deretter `Tasks.json` fra mappen Tasks her. Sjekk forhåndsvisningen og last ned CSV-filen. Konverteringen skjer i nettleseren uten tilgang til Google-kontoen din.

## Slik vises lister og undergjøremål i regnearket

Hvert gjøremål får en egen rad i samme rekkefølge som i filen. Hvis «Bestill rom» er et undergjøremål til «Planlegg workshop», vises begge i regnearket. På raden for undergjøremålet står «Planlegg workshop» i kolonnen `Parent task`. ID-en til det overordnede gjøremålet slås bare opp i samme liste. Hvis gjøremålet mangler eller ID-en ikke er entydig, blir tittelfeltet for det overordnede gjøremålet stående tomt. ID-en eksporteres likevel.

CSV-filen har engelske kolonneoverskrifter og beholder statuskoder som `needsAction` og `completed`. Den tar med fullførte gjøremål og eventuelle slettede eller skjulte oppføringer. Filtrer på kolonnene `Deleted` og `Hidden` for å utelate slettede og skjulte oppføringer. Oppføringer som mangler både tittel, notater og ID, hoppes over.

## Frister og planlagt start

Fristen og planlagt start kan være forskjellige. CSV-filen har egne kolonner for `Due` og `Scheduled start`. Starttidspunktet som er merket som gjeldende, brukes hvis det finnes. Ellers brukes det første tilgjengelige. Datoene beholder de opprinnelige tidssonene. Filen er et øyeblikksbilde og oppretter ikke gjentakende påminnelser på nytt.

Importer CSV-filen som UTF-8 og velg tekstformat for ID- og datokolonnene for å unngå automatiske endringer. Mulige formler får en apostrof foran. Se gjennom private notater i [CSV-redigereren](/no/tools/csv-editor/) før du deler filen, eller [konverter CSV til XLSX](/no/tools/csv-to-xlsx-converter/) for å lage en Excel-arbeidsbok.
