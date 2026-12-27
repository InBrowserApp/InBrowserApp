## Organiser bilder etter opptaksdato

Velg JPEG-, HEIC-, PNG- eller TIFF-bilder fra ett eller flere kameraer. Velg et datoformat, kontroller de foreslåtte filnavnene og last ned ZIP-filen. Pakk den ut i en ny mappe og sorter etter filnavn for å se bildene i opptaksrekkefølge. Originalfilene blir liggende.

Et bilde med navnet `IMG_4081.JPG` som ble tatt 5. mars 2024 klokken 14:07:09, blir for eksempel `2024-03-05_14-07-09.JPG`. Hvis du beholder originalnavnet, får du `2024-03-05_14-07-09_IMG_4081.JPG`. Hvis flere bilder ville fått samme navn, legger verktøyet til `_002`, `_003` og så videre i rekkefølgen de ble valgt. Lange navn kan forkortes og utrygge tegn erstattes for utpakking.

## Hvorfor noen bilder hoppes over

Verktøyet leser EXIF-feltet `DateTimeOriginal` slik kameraet registrerte det, uten å konvertere tidssoner. Kontroller at kameraklokkene stemmer overens før du slår sammen samlinger. Endringsdatoen til en fil kan endres når du kopierer eller redigerer den og brukes derfor aldri som erstatning.

Skjermbilder, redigerte bilder og bilder fra meldingsapper mangler ofte et fullstendig opptakstidspunkt. Kontroller en fil i [EXIF-viseren](/no/tools/exif-viewer/) eller bruk [verktøyet for å gi flere filer nye navn](/no/tools/batch-file-renamer/) til å nummerere filer uten dato.

ZIP-filen inneholder det opprinnelige filinnholdet, inkludert stedsdata. Bruk [verktøyet for å fjerne bildemetadata](/no/tools/image-metadata-cleaner/) på kopiene med nye navn før du deler dem hvis du vil fjerne denne informasjonen.
