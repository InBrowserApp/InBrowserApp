## Ordna foton efter fotograferingsdatum

Välj JPEG-, HEIC-, PNG- eller TIFF-foton från en eller flera kameror. Välj ett datumformat, granska de föreslagna filnamnen och ladda ner ZIP-filen. Packa upp den i en ny mapp och sortera efter filnamn för att se fotona i fotograferingsordning. Originalfilerna ligger kvar.

Ett foto som heter `IMG_4081.JPG` och togs den 5 mars 2024 klockan 14:07:09 blir till exempel `2024-03-05_14-07-09.JPG`. Om du behåller originalnamnet får du `2024-03-05_14-07-09_IMG_4081.JPG`. Om flera bilder skulle få samma namn lägger verktyget till `_002`, `_003` och så vidare i den ordning de valdes. Långa namn kan kortas och osäkra tecken ersättas för uppackningen.

## Varför vissa foton hoppas över

Verktyget läser EXIF-taggen `DateTimeOriginal` som kameran har registrerat den, utan att konvertera tidszoner. Kontrollera att kamerornas klockor stämmer överens innan du slår ihop samlingar. En fils ändringsdatum kan ändras när du kopierar eller redigerar den och används därför aldrig som ersättning.

Skärmbilder, redigerade bilder och foton från meddelandeappar saknar ofta fullständig fotograferingstid. Kontrollera en fil i [EXIF-visaren](/sv/tools/exif-viewer/) eller använd [verktyget för att byta namn på flera filer](/sv/tools/batch-file-renamer/) för att numrera filer utan datum.

ZIP-filen innehåller det ursprungliga filinnehållet, inklusive platsdata. Använd [verktyget för att ta bort bildmetadata](/sv/tools/image-metadata-cleaner/) på kopiorna med nya namn innan du delar dem om du vill ta bort informationen.
