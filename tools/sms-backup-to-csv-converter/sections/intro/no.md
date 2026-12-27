## Eksporter Android-meldinger til et regneark

Velg **meldings-XML** opprettet av SyncTechs SMS Backup & Restore. Hvis sikkerhetskopien er pakket i ZIP, pakk først ut XML-filen. Anropslogger, telefondatabaser og skjermbilder bruker andre formater. Verktøyet leser lokal UTF-8-XML på opptil 64 MiB og 100 000 meldinger.

Kontroller forhåndsvisningen og last ned CSV-filen. Importer den som UTF-8 med komma som skilletegn. Sett telefonnummer- og tidsstempelkolonnene til **tekst** for å bevare innledende nuller, plusstegn og lange tall. Du kan også åpne filen i [CSV-redigereren](/no/tools/csv-editor/).

## Hva inneholder hver rad?

Konvertereren følger [SyncTechs XML-feltdefinisjoner](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Hver SMS eller MMS blir én rad i filrekkefølge. Gjentatte meldinger beholdes.

- `date_ms` er det opprinnelige tidsstempelet i millisekunder. For eksempel blir `1704067200000` til `2024-01-01T00:00:00.000Z` i `date_utc`.
- `kind` skiller SMS fra MMS. `box` bruker Androids postbokskode: 1 for mottatt, 2 for sendt og 3 for utkast. `read` bruker 1 for lest og 0 for ulest.
- `address` og `contact_name` kommer fra sikkerhetskopien. Navn kan mangle. For gruppe-MMS brukes separate kolonner for avsender og mottaker. Kontaktnavn samsvarer ikke nødvendigvis med adressene etter plassering.

## Hvorfor kan en MMS mangle tekst?

Konvertereren setter sammen ren tekstdeler med linjeskift. En MMS med bare bilde får likevel en rad med tom meldingstekst. Medier og presentasjonsdata er utelatt. For store sikkerhetskopier kan du lage en mindre uten medier eller velge færre samtaler.

Behandlingen skjer i denne nettleseren. En beskyttende apostrof legges til i celler som kan tolkes som regnearkformler. Behold original XML for gjenoppretting og beskytt den nedlastede CSV-filen på samme måte som originalmeldingene.
