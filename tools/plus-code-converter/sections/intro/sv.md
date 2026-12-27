## Omvandla en Plus Code till GPS-koordinater

En Plus Code, även kallad Open Location Code, anger ett rektangulärt område. Den kan beskriva en leveransingång eller mötesplats utan gatuadress. Klistra in en fullständig kod med plustecknet för att få mitten och båda hörnen. Koordinaterna stannar i webbläsaren.

Till exempel har `8FVC2222+22` mittpunkten `47.0000625, 8.0000625`. Det första talet är latitud och det andra longitud. Alla punkter i cellen delar koden, så avkodningen kan inte återställa den ursprungliga GPS-mätningen.

## Använda en kort Plus Code

En lokal adress kan visa bara `2222+22` följt av ett ortnamn. Ange bara koden och sedan en närliggande punkt som `47, 8` i detta exempel. Omvandlaren återställer det saknade prefixet genom att hitta närmaste matchande cell. Den söker inte efter ortnamn.

Samma korta kod kan avse många platser. En avlägsen referens kan ge fel resultat. Kontrollera koordinaterna och dela hela koden när mottagaren befinner sig någon annanstans.

## Välj precision

För att skapa en kod anger du latitud och longitud i decimalgrader. För grader, minuter och sekunder använder du först [koordinatomvandlaren](/sv/tools/dms-coordinate-converter/). Med decimalkomma anger du `47,0000625; 8,0000625`.

Standardlängden på 10 tecken räknar inte med plustecknet. Cellen är cirka 14 meter hög och upp till 14 meter bred vid ekvatorn. Ett elfte tecken delar cellen i fem rader och fyra kolumner. Fler siffror förbättrar inte GPS-sensorns noggrannhet. [Open Location Code-specifikationen](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) anger upp till 15 signifikanta tecken. För ett annat rutnät använder du [Geohash-omvandlaren](/sv/tools/geohash-encoder-decoder/).
