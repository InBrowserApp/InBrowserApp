## Eksporter bildemetadata til et regneark

Velg flere originalbilder eller slipp dem sammen. Kontroller tabellen, velg om GPS-koordinater skal tas med og last ned CSV-filen i UTF-8. Hver fil får en egen rad i valgt rekkefølge, også når to filer har samme navn. Filtrer etter kameramodell eller sorter etter opptaksdato i Excel eller et annet regneark.

## Les kamerainnstillingene i CSV-filen

Opptaksdatoen kommer fra EXIF-taggen `DateTimeOriginal`. Kameratiden `2025:04:12 16:30:00` skrives som `2025-04-12 16:30:00` uten endring av tidssone. Filens endringsdato brukes aldri som erstatning.

Eksponeringstiden er i sekunder. En lukkertid på 1/250 s blir `0.004`. Et bilde tatt med f/2.8 og et objektiv på 50 mm har blendertall `2.8` og brennvidde `50`. Kameraprodusent, modell, objektiv, ISO og filstørrelse i byte har egne kolonner.

## Hvorfor er noen celler tomme?

Et lesbart bilde kan mangle noen eller alle de valgte taggene. Skjermbilder og meldingsapper utelater ofte EXIF-data. En uleselig fil kan være skadet eller ha et format som ikke støttes. Begge blir med i CSV-filen slik at du kan sammenligne listen med originalene. Bruk [EXIF-viseren](../exif-viewer/) for å undersøke én fil i detalj.

Koordinater er utelatt som standard. Slå dem bare på hvis du vil dele de registrerte stedene. CSV-filen bruker desimalgrader og negative verdier for sør og vest. Kontroller også filnavn og opptakstid før deling. Bruk [verktøyet for å fjerne bildemetadata](../image-metadata-cleaner/) for å fjerne metadata fra selve bildene.
