## Exportera fotometadata till ett kalkylblad

Välj flera originalfoton eller släpp dem tillsammans. Granska tabellen, välj om GPS-koordinater ska ingå och ladda ner CSV-filen i UTF-8. Varje fil får en egen rad i urvalsordning, även när två filer har samma namn. Filtrera efter kameramodell eller sortera efter fotograferingsdatum i Excel eller ett annat kalkylprogram.

## Läs kamerainställningarna i CSV-filen

Fotograferingsdatumet kommer från EXIF-taggen `DateTimeOriginal`. Kameratiden `2025:04:12 16:30:00` skrivs som `2025-04-12 16:30:00` utan tidszonsändring. Filens ändringsdatum används aldrig som ersättning.

Exponeringstiden anges i sekunder. Slutartiden 1/250 s blir `0.004`. Ett foto taget med f/2.8 och 50 mm objektiv har bländartalet `2.8` och brännvidden `50`. Kameratillverkare, modell, objektiv, ISO och filstorlek i byte har egna kolumner.

## Varför är vissa celler tomma?

En läsbar bild kan sakna några eller alla valda taggar. Skärmbilder och meddelandeappar utelämnar ofta EXIF-data. En oläsbar fil kan vara skadad eller ha ett format som inte stöds. Båda finns kvar i CSV-filen så att du kan jämföra listan med originalen. Använd [EXIF-visaren](../exif-viewer/) för att granska en fil i detalj.

Koordinater är exkluderade som standard. Aktivera dem bara om du vill dela de registrerade platserna. CSV-filen använder decimalgrader och negativa värden för söder och väster. Kontrollera även filnamn och fotograferingstider innan du delar. Använd [verktyget för att rensa bildmetadata](../image-metadata-cleaner/) för att ta bort metadata från själva fotona.
