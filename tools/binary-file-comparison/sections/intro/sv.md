## Så jämför du två binära filer

Välj de två filerna och klicka på **Jämför filer**. Det fungerar med arkiv, inbyggda programvaruavbilder, exporterade data och andra filer. Verktyget läser motsvarande bytepositioner i block och räknar alla skillnader. Båda filerna läses i webbläsaren och stannar på din enhet.

## Läs positioner och hexadecimala byte

Positionen räknas från noll vid början av varje fil. Exempelvis är `0x00000010` position 16, den sjuttonde byten. Om samma position har `7F` i den första filen och `80` i den andra är det en avvikande byteposition. Tabellen visar högst de första 64 skillnaderna i ordning och totalsumman omfattar alla avvikande positioner.

## Jämför filer med olika längd

När en fil är kortare visar tabellen **Filens slut** vid positioner som den inte når. Om en fil på 100 byte är identisk med de första 100 byten i en fil på 104 byte finns den första skillnaden på position 100 och totalt finns fyra skillnader. Jämförelsen använder samma positioner, så en infogad byte kan förskjuta resten av en fil och skapa många senare skillnader.
